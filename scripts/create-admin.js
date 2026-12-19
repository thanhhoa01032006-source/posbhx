require('dotenv').config();

const readline=require('node:readline/promises');
const {stdin,stdout}=require('node:process');
const {StringDecoder}=require('node:string_decoder');
const bcrypt=require('bcryptjs');
const {getPool,closePool}=require('../server/db');

function askHidden(label){
  if(!stdin.isTTY||typeof stdin.setRawMode!=='function')return Promise.reject(new Error('Run this command in an interactive terminal so the password can be hidden.'));
  return new Promise((resolve,reject)=>{
    const previousRaw=stdin.isRaw;
    const decoder=new StringDecoder('utf8');
    let value='';
    stdout.write(label);
    stdin.setRawMode(true);
    stdin.resume();
    const cleanup=()=>{
      stdin.off('data',onData);
      stdin.setRawMode(Boolean(previousRaw));
      stdout.write('\n');
    };
    const onData=buffer=>{
      for(const character of decoder.write(buffer)){
        if(character==='\u0003'){
          cleanup();
          reject(new Error('Admin creation cancelled.'));
          return;
        }
        if(character==='\n'||character==='\r'){
          cleanup();
          resolve(value);
          return;
        }
        if(character==='\u0008'||character==='\u007f')value=Array.from(value).slice(0,-1).join('');
        else if(character>=' ')value+=character;
      }
    };
    stdin.on('data',onData);
  });
}

async function main(){
  const prompt=readline.createInterface({input:stdin,output:stdout});
  const username=(await prompt.question('Admin username (4-50 letters, numbers, underscores): ')).trim();
  const name=(await prompt.question('Full name: ')).trim();
  const phone=(await prompt.question('Vietnamese mobile phone: ')).trim();
  const address=(await prompt.question('Address (optional): ')).trim();
  prompt.close();

  if(!/^[a-zA-Z0-9_]{4,50}$/.test(username))throw new Error('Username is invalid.');
  if(name.length<2||name.length>100)throw new Error('Full name must be 2-100 characters.');
  if(!/^0[35789][0-9]{8}$/.test(phone))throw new Error('Phone number is invalid.');
  if(address.length>200)throw new Error('Address must be at most 200 characters.');

  const password=await askHidden('Admin password (6-50 characters, no spaces): ');
  const confirmation=await askHidden('Confirm password: ');
  if(password.length<6||password.length>50||/\s/.test(password))throw new Error('Password must be 6-50 characters with no spaces.');
  if(password!==confirmation)throw new Error('Passwords do not match.');

  const pool=getPool();
  const [accounts]=await pool.query('SELECT COUNT(*) AS count FROM TAI_KHOAN');
  if(Number(accounts[0].count)>0)throw new Error('An account already exists. Use an existing administrator account instead.');
  const [units]=await pool.query('SELECT MaDonVi FROM DON_VI WHERE MaDonVi=1');
  if(!units.length)throw new Error('The base schema is missing. Run npm run db:schema first.');

  const connection=await pool.getConnection();
  try{
    await connection.beginTransaction();
    const [employee]=await connection.execute(
      'INSERT INTO NHAN_VIEN(TenNV,SDT,DiaChi,NgayVaoLam,FK_MaDonVi,FK_MaTrangThaiNV) VALUES(?,?,?,CURDATE(),1,1)',
      [name,phone,address]
    );
    const passwordHash=await bcrypt.hash(password,12);
    const [account]=await connection.execute(
      'INSERT INTO TAI_KHOAN(TenDangNhap,MatKhau,FK_MaNV) VALUES(?,?,?)',
      [username,passwordHash,employee.insertId]
    );
    await connection.execute(
      'INSERT INTO CHI_TIET_NHOM_USER(FK_MaTK,FK_MaNhom) VALUES(?,3)',
      [account.insertId]
    );
    await connection.commit();
    console.log(`Administrator account "${username}" created. The password was not stored in a file.`);
  }catch(error){
    await connection.rollback();
    if(error.code==='ER_DUP_ENTRY')throw new Error('Username or phone number is already in use.');
    throw error;
  }finally{
    connection.release();
  }
}

main().catch(error=>{
  console.error(error.message);
  process.exitCode=1;
}).finally(closePool);
