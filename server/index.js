require('dotenv').config();

const express=require('express');
const cors=require('cors');
const helmet=require('helmet');
const multer=require('multer');
const rateLimit=require('express-rate-limit');
const bcrypt=require('bcryptjs');
const {getPool}=require('./db');
const {createToken,verifyToken,normalizeBcryptHash}=require('./auth');

class HttpError extends Error{
  constructor(status,message){
    super(message);
    this.status=status;
  }
}

const app=express();
const port=Number(process.env.PORT||3001);
const jwtSecret=process.env.JWT_SECRET||'';
const configuredOrigins=(process.env.FRONTEND_ORIGINS||'').split(',').map(value=>value.trim()).filter(Boolean);
const allowedOrigins=new Set(configuredOrigins.length?configuredOrigins:process.env.NODE_ENV==='production'?[]:['http://localhost:3000']);

if(!jwtSecret)throw new Error('JWT_SECRET is required.');
if(process.env.NODE_ENV==='production'&&jwtSecret.length<32)throw new Error('JWT_SECRET must be at least 32 characters in production.');

app.set('trust proxy',1);
app.use(helmet());
const corsOptions={
  origin(origin,callback){
    if(!origin||allowedOrigins.has(origin))return callback(null,true);
    return callback(new HttpError(403,'Nguồn truy cập này chưa được cho phép.'));
  },
  methods:['GET','POST','OPTIONS'],
  allowedHeaders:['Content-Type','Authorization'],
};
app.use(cors(corsOptions));
app.options('*',cors(corsOptions));
app.use(express.json({limit:'10mb'}));
app.use(express.urlencoded({extended:true,limit:'10mb'}));

const upload=multer({
  storage:multer.memoryStorage(),
  limits:{fileSize:5*1024*1024,files:1},
});

const loginLimiter=rateLimit({
  windowMs:15*60*1000,
  limit:10,
  standardHeaders:true,
  legacyHeaders:false,
  message:{success:false,message:'Quá nhiều lần đăng nhập không thành công. Vui lòng thử lại sau.'},
});

function requireRole(user,roles){
  if(!user)throw new HttpError(401,'Vui lòng đăng nhập.');
  if(!roles.includes(user.role))throw new HttpError(403,'Bạn không có quyền thực hiện thao tác này.');
}

function integer(value,fallback=0){
  const parsed=Number(value??fallback);
  return Number.isSafeInteger(parsed)?parsed:NaN;
}

function text(value){
  return typeof value==='string'?value.trim():String(value??'').trim();
}

function validDate(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const parsed=new Date(value+'T00:00:00Z');
  return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
}

function parseCart(value){
  if(Array.isArray(value))return value;
  if(typeof value!=='string')return [];
  try{
    const parsed=JSON.parse(value);
    return Array.isArray(parsed)?parsed:[];
  }catch{
    return [];
  }
}

function currentUserFromRequest(req){
  const authorization=req.get('authorization')||'';
  const match=authorization.match(/^Bearer\s+(.+)$/i);
  const user=match?verifyToken(match[1],jwtSecret):null;
  if(!user)throw new HttpError(401,'Vui lòng đăng nhập lại.');
  return user;
}

async function transaction(callback){
  const connection=await getPool().getConnection();
  try{
    await connection.beginTransaction();
    const result=await callback(connection);
    await connection.commit();
    return result;
  }catch(error){
    await connection.rollback();
    throw error;
  }finally{
    connection.release();
  }
}

async function findUser(username){
  const [rows]=await getPool().execute(
    `SELECT nv.MaNV,nv.TenNV,nv.SDT,nv.FK_MaTrangThaiNV,tk.TenDangNhap,
            (SELECT nhom.TenNhom
             FROM CHI_TIET_NHOM_USER cnu
             JOIN NHOM_NGUOI_DUNG nhom ON nhom.MaNhom=cnu.FK_MaNhom
             WHERE cnu.FK_MaTK=tk.MaTK
             ORDER BY nhom.MaNhom DESC LIMIT 1) AS TenNhom
     FROM TAI_KHOAN tk
     JOIN NHAN_VIEN nv ON nv.MaNV=tk.FK_MaNV
     WHERE tk.TenDangNhap=?
     LIMIT 1`,
    [username]
  );
  const row=rows[0];
  if(!row||![1,2].includes(Number(row.FK_MaTrangThaiNV)))return null;
  let role=row.TenNhom||'Nhân viên bán hàng';
  if(username==='quantri')role='Quản trị';
  else if(username==='quanly')role='Quản lý';
  else if(username==='nhanvien')role='Nhân viên bán hàng';
  return {id:Number(row.MaNV),username,name:row.TenNV,role};
}

async function login(req,res){
  const username=text(req.body.username);
  const password=String(req.body.password??'');
  if(!/^[a-zA-Z0-9_]{4,50}$/.test(username)||password.length<6||password.length>50||password.trim()!==password||/\s/.test(password)){
    throw new HttpError(401,'Tên đăng nhập hoặc mật khẩu không đúng.');
  }
  const [accounts]=await getPool().execute('SELECT MatKhau FROM TAI_KHOAN WHERE TenDangNhap=?',[username]);
  const account=accounts[0];
  if(!account||!await bcrypt.compare(password,normalizeBcryptHash(account.MatKhau))){
    throw new HttpError(401,'Tên đăng nhập hoặc mật khẩu không đúng.');
  }
  const user=await findUser(username);
  if(!user)throw new HttpError(403,'Tài khoản không có trạng thái được phép đăng nhập.');
  return res.json({success:true,user,token:createToken(user,jwtSecret)});
}

function imageMime(buffer){
  if(buffer.length>=3&&buffer[0]===0xff&&buffer[1]===0xd8&&buffer[2]===0xff)return 'image/jpeg';
  if(buffer.length>=8&&buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'image/png';
  if(buffer.length>=12&&buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP')return 'image/webp';
  return null;
}

async function actionHandler(req,res){
  const input=req.body||{};
  const action=text(input.action);
  if(action==='login')return login(req,res);
  if(action==='logout')return res.json({success:true});

  const user=currentUserFromRequest(req);
  if(action==='session')return res.json({success:true,user});

  const pool=getPool();
  if(action==='categories'){
    requireRole(user,['Quản lý','Quản trị']);
    const [items]=await pool.query('SELECT MaDanhMuc,TenDanhMuc FROM DANH_MUC_SP ORDER BY MaDanhMuc');
    return res.json({success:true,items});
  }

  if(action==='category_save'){
    requireRole(user,['Quản lý','Quản trị']);
    const id=integer(input.id);
    const name=text(input.name);
    if(!Number.isSafeInteger(id)||id<0)throw new HttpError(422,'Mã danh mục không hợp lệ.');
    if(name.length<1||name.length>100)throw new HttpError(422,'Tên danh mục phải từ 1 đến 100 ký tự.');
    try{
      let categoryId=id;
      if(id>0){
        await pool.execute('UPDATE DANH_MUC_SP SET TenDanhMuc=? WHERE MaDanhMuc=?',[name,id]);
      }else{
        const [result]=await pool.execute('INSERT INTO DANH_MUC_SP(TenDanhMuc) VALUES (?)',[name]);
        categoryId=result.insertId;
      }
      return res.json({success:true,id:categoryId});
    }catch(error){
      if(error.code==='ER_DUP_ENTRY'||error.code==='ER_NO_REFERENCED_ROW_2')throw new HttpError(422,'Tên danh mục đã tồn tại hoặc dữ liệu không hợp lệ.');
      throw error;
    }
  }

  if(action==='product_image'){
    requireRole(user,['Quản lý','Quản trị']);
    const productId=integer(input.product_id);
    if(!Number.isSafeInteger(productId)||productId<=0)throw new HttpError(422,'Mã sản phẩm không hợp lệ.');
    if(!req.file)throw new HttpError(422,'Vui lòng chọn file hình ảnh hợp lệ.');
    const mime=imageMime(req.file.buffer);
    if(!mime)throw new HttpError(422,'Chỉ hỗ trợ hình ảnh JPG, PNG hoặc WebP.');
    const [products]=await pool.execute('SELECT MaSP FROM SAN_PHAM WHERE MaSP=?',[productId]);
    if(!products.length)throw new HttpError(404,'Không tìm thấy sản phẩm.');
    await pool.execute(
      'UPDATE SAN_PHAM SET HinhAnh=?,LoaiHinhAnh=?,NgayCapNhatTon=NOW() WHERE MaSP=?',
      [req.file.buffer,mime,productId]
    );
    return res.json({success:true,image:'data:image updated in database'});
  }

  if(action==='products'){
    const [items]=await pool.query(
      `SELECT sp.MaSP,sp.TenSP,sp.Barcode,sp.FK_MaDanhMuc,dm.TenDanhMuc,
              sp.FK_MaTrangThaiSP,tt.TenTrangThaiSP,sp.GiaBan,sp.DonViTinh,
              sp.HinhAnh,sp.LoaiHinhAnh,sp.SoLuongTon,sp.MucTonToiThieu,sp.HanSuDung,sp.NgayCapNhatTon
       FROM SAN_PHAM sp
       JOIN DANH_MUC_SP dm ON dm.MaDanhMuc=sp.FK_MaDanhMuc
       JOIN TRANG_THAI_SP tt ON tt.MaTrangThaiSP=sp.FK_MaTrangThaiSP
       ORDER BY sp.MaSP`
    );
    const result=items.map(item=>({
      ...item,
      HinhAnh:item.HinhAnh?`data:${item.LoaiHinhAnh||'image/jpeg'};base64,${Buffer.from(item.HinhAnh).toString('base64')}`:null,
    }));
    return res.json({success:true,items:result});
  }

  if(action==='product_save'){
    requireRole(user,['Quản lý','Quản trị']);
    const id=integer(input.id);
    const name=text(input.name);
    const barcode=text(input.barcode);
    const category=integer(input.category);
    const price=integer(input.price,-1);
    const unit=text(input.unit);
    const status=integer(input.status,1);
    const minStock=integer(input.min_stock);
    const expiry=text(input.expiry);
    if(!Number.isSafeInteger(id)||id<0)throw new HttpError(422,'Mã sản phẩm không hợp lệ.');
    if(!Number.isSafeInteger(category)||category<=0)throw new HttpError(422,'Danh mục sản phẩm không hợp lệ.');
    if(name.length<1||name.length>200)throw new HttpError(422,'Tên sản phẩm phải từ 1 đến 200 ký tự.');
    if(!/^[0-9]{13}$/.test(barcode))throw new HttpError(422,'Mã vạch phải đúng 13 chữ số.');
    if(!Number.isSafeInteger(price)||price<0||price>999999999)throw new HttpError(422,'Giá bán không hợp lệ.');
    if(unit.length<1||unit.length>20)throw new HttpError(422,'Đơn vị tính không hợp lệ.');
    if(![1,2].includes(status))throw new HttpError(422,'Trạng thái sản phẩm không hợp lệ.');
    if(!Number.isSafeInteger(minStock)||minStock<0||minStock>99999)throw new HttpError(422,'Mức tồn tối thiểu phải từ 0 đến 99.999.');
    if(expiry&&!validDate(expiry))throw new HttpError(422,'Hạn sử dụng không hợp lệ.');
    if(id===0&&expiry&&expiry<=new Date().toISOString().slice(0,10))throw new HttpError(422,'Hạn sử dụng phải sau ngày hiện tại.');
    try{
      let productId=id;
      if(id>0){
        await pool.execute(
          `UPDATE SAN_PHAM SET TenSP=?,Barcode=?,FK_MaDanhMuc=?,FK_MaTrangThaiSP=?,GiaBan=?,
           DonViTinh=?,MucTonToiThieu=?,HanSuDung=?,NgayCapNhatTon=NOW() WHERE MaSP=?`,
          [name,barcode,category,status,price,unit,minStock,expiry||null,id]
        );
      }else{
        const [result]=await pool.execute(
          `INSERT INTO SAN_PHAM(TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,
           HinhAnh,LoaiHinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu,HanSuDung)
           VALUES(?,?,?,?,?,?,NULL,NULL,0,NOW(),?,?)`,
          [name,barcode,category,status,price,unit,minStock,expiry||null]
        );
        productId=result.insertId;
      }
      return res.json({success:true,id:productId});
    }catch(error){
      if(error.code==='ER_DUP_ENTRY'||error.code==='ER_NO_REFERENCED_ROW_2')throw new HttpError(422,'Mã vạch đã tồn tại hoặc danh mục không hợp lệ.');
      throw error;
    }
  }

  if(action==='receipt'){
    requireRole(user,['Nhân viên bán hàng','Quản lý','Quản trị']);
    const productId=integer(input.product_id);
    const quantity=integer(input.quantity);
    const expiry=text(input.expiry)||null;
    const note=text(input.note);
    if(!Number.isSafeInteger(productId)||productId<=0)throw new HttpError(422,'Mã sản phẩm không hợp lệ.');
    if(!Number.isSafeInteger(quantity)||quantity<=0||quantity>99999)throw new HttpError(422,'Số lượng nhập phải là số nguyên dương không quá 99.999.');
    if(expiry&&!validDate(expiry))throw new HttpError(422,'Hạn sử dụng không hợp lệ.');
    if(expiry&&expiry<=new Date().toISOString().slice(0,10))throw new HttpError(422,'Hạn sử dụng phải sau ngày hiện tại.');
    if(note.length>255)throw new HttpError(422,'Ghi chú không được quá 255 ký tự.');
    try{
      await transaction(async connection=>{
        const [rows]=await connection.execute('SELECT MaSP,FK_MaTrangThaiSP FROM SAN_PHAM WHERE MaSP=? FOR UPDATE',[productId]);
        if(!rows[0]||Number(rows[0].FK_MaTrangThaiSP)!==1)throw new HttpError(422,'Sản phẩm không tồn tại hoặc đang ngừng bán.');
        await connection.execute(
          'INSERT INTO NHAP_HANG(NgayNhap,FK_MaNV,FK_MaSP,SoLuong,HanSuDung,GhiChu) VALUES(NOW(),?,?,?,?,?)',
          [user.id,productId,quantity,expiry,note]
        );
        await connection.execute(
          `UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon+?,NgayCapNhatTon=NOW()${expiry?',HanSuDung=?':''} WHERE MaSP=?`,
          expiry?[quantity,expiry,productId]:[quantity,productId]
        );
      });
      return res.json({success:true,message:'Đã lưu phiếu nhập hàng.'});
    }catch(error){
      if(error instanceof HttpError)throw error;
      throw new HttpError(422,'Không thể lưu phiếu nhập hàng.');
    }
  }

  if(action==='permissions'){
    requireRole(user,['Nhân viên bán hàng','Quản lý','Quản trị']);
    const roleIds=user.role==='Nhân viên bán hàng'?[1]:[1,2];
    const placeholders=roleIds.map(()=>'?').join(',');
    const [items]=await pool.execute(
      `SELECT nhom.MaNhom,nhom.TenNhom,chuc.MaChucNang,chuc.TenChucNang
       FROM NHOM_NGUOI_DUNG nhom
       LEFT JOIN CHI_TIET_NHOM_CHUC_NANG ct ON ct.FK_MaNhom=nhom.MaNhom
       LEFT JOIN CHUC_NANG chuc ON chuc.MaChucNang=ct.FK_MaChucNang
       WHERE nhom.MaNhom IN (${placeholders})
       ORDER BY nhom.MaNhom,chuc.MaChucNang`,
      roleIds
    );
    return res.json({success:true,items});
  }

  if(action==='permission_save'){
    requireRole(user,['Quản lý','Quản trị']);
    const role=integer(input.role);
    let functions=input.functions??[];
    if(typeof functions==='string')functions=functions.split(',');
    if(!Array.isArray(functions))throw new HttpError(422,'Danh sách chức năng không hợp lệ.');
    if(![1,2].includes(role))throw new HttpError(422,'Nhóm quyền không hợp lệ.');
    const functionIds=functions.map(integer);
    const validFunctionIds=new Set([1,2,3,4,5,6,7,9]);
    if(functionIds.some(id=>!Number.isSafeInteger(id)||!validFunctionIds.has(id))){
      throw new HttpError(422,'Danh sách chức năng không hợp lệ.');
    }
    if(role===2&&!functionIds.includes(5)){
      throw new HttpError(422,'Nhóm Quản lý cần giữ quyền truy cập Nhân viên để quản lý phân quyền.');
    }
    try{
      await transaction(async connection=>{
        await connection.execute('DELETE FROM CHI_TIET_NHOM_CHUC_NANG WHERE FK_MaNhom=?',[role]);
        for(const functionId of new Set(functionIds)){
          await connection.execute(
            'INSERT IGNORE INTO CHI_TIET_NHOM_CHUC_NANG(FK_MaNhom,FK_MaChucNang) VALUES(?,?)',
            [role,functionId]
          );
        }
      });
      return res.json({success:true});
    }catch(error){
      throw new HttpError(500,'Không thể lưu phân quyền.');
    }
  }

  if(action==='employees'){
    requireRole(user,['Quản lý','Quản trị']);
    const [items]=await pool.query(
      `SELECT nv.MaNV,nv.TenNV,nv.SDT,nv.DiaChi,nv.NgayVaoLam,nv.FK_MaTrangThaiNV,
              tt.TenTrangThaiNV,nhom.TenNhom,tkt.MaTK,tkt.TenDangNhap
       FROM NHAN_VIEN nv
       JOIN TRANG_THAI_NV tt ON tt.MaTrangThaiNV=nv.FK_MaTrangThaiNV
       LEFT JOIN TAI_KHOAN tkt ON tkt.FK_MaNV=nv.MaNV
       LEFT        JOIN CHI_TIET_NHOM_USER cnu ON cnu.FK_MaTK=tkt.MaTK
       LEFT JOIN NHOM_NGUOI_DUNG nhom ON nhom.MaNhom=cnu.FK_MaNhom
       ORDER BY nv.MaNV`
    );
    return res.json({success:true,items});
  }

  if(action==='employee_save'){
    requireRole(user,['Quản lý','Quản trị']);
    const name=text(input.name);
    const phone=text(input.phone);
    const username=text(input.username);
    const password=String(input.password??'');
    const role=text(input.role||'Nhân viên bán hàng');
    const status=integer(input.status,1);
    const address=text(input.address);
    if(name.length<2||name.length>100)throw new HttpError(422,'Họ tên nhân viên phải từ 2 đến 100 ký tự.');
    if(address.length>200)throw new HttpError(422,'Địa chỉ nhân viên không được quá 200 ký tự.');
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new HttpError(422,'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.');
    if(!/^[a-zA-Z0-9_]{4,50}$/.test(username))throw new HttpError(422,'Tên đăng nhập không hợp lệ.');
    if(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password))throw new HttpError(422,'Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.');
    if(!['Nhân viên bán hàng','Quản lý','Quản trị'].includes(role))throw new HttpError(422,'Nhóm quyền không hợp lệ.');
    if(![1,2,3,4].includes(status))throw new HttpError(422,'Trạng thái nhân viên không hợp lệ.');
    const roleId=role==='Quản lý'?2:role==='Quản trị'?3:1;
    try{
      const employeeId=await transaction(async connection=>{
        const [phoneRows]=await connection.execute('SELECT MaNV FROM NHAN_VIEN WHERE SDT=?',[phone]);
        if(phoneRows.length)throw new HttpError(422,'Số điện thoại đã được sử dụng bởi nhân viên khác.');
        const [employee]=await connection.execute(
          'INSERT INTO NHAN_VIEN(TenNV,SDT,DiaChi,NgayVaoLam,FK_MaDonVi,FK_MaTrangThaiNV) VALUES(?,?,?,CURDATE(),1,?)',
          [name,phone,address,status]
        );
        const hash=await bcrypt.hash(password,12);
        const [account]=await connection.execute(
          'INSERT INTO TAI_KHOAN(TenDangNhap,MatKhau,FK_MaNV) VALUES(?,?,?)',
          [username,hash,employee.insertId]
        );
        await connection.execute('INSERT INTO CHI_TIET_NHOM_USER(FK_MaTK,FK_MaNhom) VALUES(?,?)',[account.insertId,roleId]);
        return employee.insertId;
      });
      return res.json({success:true,id:employeeId});
    }catch(error){
      if(error instanceof HttpError)throw error;
      if(error.code==='ER_DUP_ENTRY')throw new HttpError(422,'Tên đăng nhập hoặc số điện thoại đã tồn tại.');
      throw error;
    }
  }

  if(action==='employee_update'){
    requireRole(user,['Quản lý','Quản trị']);
    const id=integer(input.id);
    const name=text(input.name);
    const phone=text(input.phone);
    const address=text(input.address);
    const username=text(input.username);
    const password=String(input.password??'');
    const status=integer(input.status,1);
    if(!Number.isSafeInteger(id)||id<=0)throw new HttpError(422,'Nhân viên không hợp lệ.');
    if(name.length<2||name.length>100)throw new HttpError(422,'Họ tên nhân viên phải từ 2 đến 100 ký tự.');
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new HttpError(422,'Số điện thoại di động Việt Nam không hợp lệ.');
    if(address.length>200)throw new HttpError(422,'Địa chỉ nhân viên không được quá 200 ký tự.');
    if(!/^[a-zA-Z0-9_]{4,50}$/.test(username))throw new HttpError(422,'Tên đăng nhập phải từ 4 đến 50 ký tự, không dấu và không khoảng trắng.');
    if(password&&(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password)))throw new HttpError(422,'Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.');
    if(![1,2,3,4].includes(status))throw new HttpError(422,'Trạng thái nhân viên không hợp lệ.');
    const passwordHash=password?await bcrypt.hash(password,12):null;
    try{
      await transaction(async connection=>{
        const [duplicates]=await connection.execute('SELECT MaNV FROM NHAN_VIEN WHERE SDT=? AND MaNV<>?',[phone,id]);
        if(duplicates.length)throw new HttpError(422,'Số điện thoại đã được sử dụng bởi nhân viên khác.');
        const [accounts]=await connection.execute('SELECT MaTK FROM TAI_KHOAN WHERE FK_MaNV=? FOR UPDATE',[id]);
        const account=accounts[0];
        if(!account)throw new HttpError(422,'Nhân viên chưa có tài khoản đăng nhập.');
        const [usernameDuplicates]=await connection.execute(
          'SELECT MaTK FROM TAI_KHOAN WHERE TenDangNhap=? AND MaTK<>?',
          [username,account.MaTK]
        );
        if(usernameDuplicates.length)throw new HttpError(422,'Tên đăng nhập đã được sử dụng.');
        await connection.execute(
          'UPDATE NHAN_VIEN SET TenNV=?,SDT=?,DiaChi=?,FK_MaTrangThaiNV=? WHERE MaNV=?',
          [name,phone,address,status,id]
        );
        if(passwordHash){
          await connection.execute('UPDATE TAI_KHOAN SET TenDangNhap=?,MatKhau=? WHERE MaTK=?',[username,passwordHash,account.MaTK]);
        }else{
          await connection.execute('UPDATE TAI_KHOAN SET TenDangNhap=? WHERE MaTK=?',[username,account.MaTK]);
        }
      });
      return res.json({success:true});
    }catch(error){
      if(error instanceof HttpError)throw error;
      if(error.code==='ER_DUP_ENTRY')throw new HttpError(422,'Tên đăng nhập hoặc số điện thoại đã tồn tại.');
      throw error;
    }
  }

  if(action==='promotions'){
    requireRole(user,['Nhân viên bán hàng','Quản lý','Quản trị']);
    const [items]=await pool.query(
      `SELECT km.MaKM,km.TenKM,lk.TenLoaiKM,km.PhanTramGiam,km.GiaTriDonToiThieu,km.NgayBD,km.NgayKT
       FROM KHUYEN_MAI km JOIN LOAI_KHUYEN_MAI lk ON lk.MaLoaiKM=km.FK_MaLoaiKM
       ORDER BY km.MaKM`
    );
    const [productRows]=await pool.query(
      `SELECT c.FK_MaKM,p.MaSP,p.TenSP,p.Barcode
       FROM CHI_TIET_KM_SAN_PHAM c JOIN SAN_PHAM p ON p.MaSP=c.FK_MaSP
       ORDER BY c.FK_MaKM,p.MaSP`
    );
    const productsByPromotion=new Map();
    for(const row of productRows){
      const promotionId=Number(row.FK_MaKM);
      if(!productsByPromotion.has(promotionId))productsByPromotion.set(promotionId,[]);
      productsByPromotion.get(promotionId).push({
        MaSP:Number(row.MaSP),TenSP:row.TenSP,Barcode:row.Barcode
      });
    }
    return res.json({success:true,items:items.map(item=>({...item,SanPham:productsByPromotion.get(Number(item.MaKM))||[]}))});
  }

  if(action==='promotion_save'){
    requireRole(user,['Quản lý','Quản trị']);
    const name=text(input.name);
    const type=integer(input.type);
    const percent=Number(input.percent);
    const minimum=integer(input.minimum);
    const from=text(input.from);
    const to=text(input.to);
    let productIds=input.product_ids;
    if(typeof productIds==='string'){
      try{productIds=JSON.parse(productIds)}catch{throw new HttpError(422,'Sản phẩm áp dụng không hợp lệ.');}
    }
    if(!Array.isArray(productIds))productIds=[];
    productIds=[...new Set(productIds.map(integer))];
    if(!name)throw new HttpError(422,'Tên chương trình không được để trống.');
    if(!Number.isFinite(percent)||percent<=0||percent>100)throw new HttpError(422,'Phần trăm giảm phải lớn hơn 0 và không quá 100.');
    if(!validDate(from)||!validDate(to)||from>to)throw new HttpError(422,'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    if(![1,2].includes(type))throw new HttpError(422,'Loại khuyến mãi không hợp lệ.');
    if(!Number.isSafeInteger(minimum)||minimum<0)throw new HttpError(422,'Giá trị đơn tối thiểu không hợp lệ.');
    if(type===1&&minimum<=0)throw new HttpError(422,'Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.');
    if(type===2&&!productIds.length)throw new HttpError(422,'Vui lòng chọn ít nhất một sản phẩm áp dụng.');
    if(productIds.some(id=>!Number.isSafeInteger(id)||id<=0))throw new HttpError(422,'Sản phẩm áp dụng không hợp lệ.');
    const saved=await transaction(async connection=>{
      if(productIds.length){
        const [matches]=await connection.query(
          `SELECT MaSP FROM SAN_PHAM WHERE MaSP IN (${productIds.map(()=>'?').join(',')})`,
          productIds
        );
        if(matches.length!==productIds.length)throw new HttpError(422,'Sản phẩm áp dụng không tồn tại.');
      }
      const [result]=await connection.execute(
        'INSERT INTO KHUYEN_MAI(TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT) VALUES(?,?,?,?,?,?)',
        [name,type,percent,minimum||null,from,to]
      );
      if(productIds.length){
        await connection.query(
          'INSERT INTO CHI_TIET_KM_SAN_PHAM(FK_MaKM,FK_MaSP) VALUES ?',
          [productIds.map(productId=>[result.insertId,productId])]
        );
      }
      return result.insertId;
    });
    return res.json({success:true,id:saved});
  }

  if(action==='promotion_update'){
    requireRole(user,['Quản lý','Quản trị']);
    const id=integer(input.id);
    const name=text(input.name);
    const type=integer(input.type);
    const percent=Number(input.percent);
    const minimum=integer(input.minimum);
    const from=text(input.from);
    const to=text(input.to);
    let productIds=input.product_ids;
    if(typeof productIds==='string'){
      try{productIds=JSON.parse(productIds)}catch{throw new HttpError(422,'Sản phẩm áp dụng không hợp lệ.');}
    }
    if(!Array.isArray(productIds))productIds=[];
    productIds=[...new Set(productIds.map(integer))];
    if(!Number.isSafeInteger(id)||id<=0)throw new HttpError(422,'Mã khuyến mãi không hợp lệ.');
    if(!name)throw new HttpError(422,'Tên chương trình không được để trống.');
    if(!Number.isFinite(percent)||percent<=0||percent>100)throw new HttpError(422,'Phần trăm giảm phải lớn hơn 0 và không quá 100.');
    if(!validDate(from)||!validDate(to)||from>to)throw new HttpError(422,'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    if(![1,2].includes(type))throw new HttpError(422,'Loại khuyến mãi không hợp lệ.');
    if(!Number.isSafeInteger(minimum)||minimum<0)throw new HttpError(422,'Giá trị đơn tối thiểu không hợp lệ.');
    if(type===1&&minimum<=0)throw new HttpError(422,'Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.');
    if(type===2&&!productIds.length)throw new HttpError(422,'Vui lòng chọn ít nhất một sản phẩm áp dụng.');
    if(productIds.some(productId=>!Number.isSafeInteger(productId)||productId<=0))throw new HttpError(422,'Sản phẩm áp dụng không hợp lệ.');
    await transaction(async connection=>{
      const [promotions]=await connection.execute('SELECT MaKM FROM KHUYEN_MAI WHERE MaKM=? FOR UPDATE',[id]);
      if(!promotions.length)throw new HttpError(404,'Không tìm thấy khuyến mãi cần sửa.');
      if(productIds.length){
        const [matches]=await connection.query(
          `SELECT MaSP FROM SAN_PHAM WHERE MaSP IN (${productIds.map(()=>'?').join(',')})`,
          productIds
        );
        if(matches.length!==productIds.length)throw new HttpError(422,'Sản phẩm áp dụng không tồn tại.');
      }
      await connection.execute(
        'UPDATE KHUYEN_MAI SET TenKM=?,FK_MaLoaiKM=?,PhanTramGiam=?,GiaTriDonToiThieu=?,NgayBD=?,NgayKT=? WHERE MaKM=?',
        [name,type,percent,minimum||null,from,to,id]
      );
      await connection.execute('DELETE FROM CHI_TIET_KM_SAN_PHAM WHERE FK_MaKM=?',[id]);
      if(productIds.length){
        await connection.query(
          'INSERT INTO CHI_TIET_KM_SAN_PHAM(FK_MaKM,FK_MaSP) VALUES ?',
          [productIds.map(productId=>[id,productId])]
        );
      }
    });
    return res.json({success:true,id});
  }

  if(action==='customer_search'){
    const phone=text(input.phone);
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new HttpError(422,'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.');
    const [customers]=await pool.execute(
      `SELECT kh.MaKH,kh.TenKH,kh.SDT,kh.DiemTichLuy,hang.TenHang
       FROM KHACH_HANG kh JOIN HANG_THANH_VIEN hang ON hang.MaHang=kh.FK_MaHang
       WHERE kh.SDT=?`,
      [phone]
    );
    return res.json({
      success:true,
      found:customers.length>0,
      customer:customers.length===1?customers[0]:null,
      customers,
    });
  }

  if(action==='customers'){
    const [items]=await pool.query(
      `SELECT kh.MaKH,kh.TenKH,kh.SDT,kh.DiemTichLuy,hang.TenHang
       FROM KHACH_HANG kh JOIN HANG_THANH_VIEN hang ON hang.MaHang=kh.FK_MaHang
       ORDER BY kh.MaKH`
    );
    return res.json({success:true,items});
  }

  if(action==='customer_save'){
    const name=text(input.name);
    const phone=text(input.phone);
    if(name.length<2||name.length>100)throw new HttpError(422,'Họ tên khách hàng phải từ 2 đến 100 ký tự.');
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new HttpError(422,'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.');
    const [employeePhone]=await pool.execute('SELECT MaNV FROM NHAN_VIEN WHERE SDT=?',[phone]);
    if(employeePhone.length)throw new HttpError(422,'Số điện thoại đã được sử dụng bởi nhân viên.');
    try{
      const [result]=await pool.execute('INSERT INTO KHACH_HANG(TenKH,SDT,DiemTichLuy,FK_MaHang) VALUES(?,?,0,1)',[name,phone]);
      return res.json({success:true,id:result.insertId});
    }catch(error){
      if(error.code==='ER_DUP_ENTRY')throw new HttpError(422,'Số điện thoại khách hàng đã tồn tại.');
      throw error;
    }
  }

  if(action==='checkout'){
    requireRole(user,['Nhân viên bán hàng','Quản lý','Quản trị']);
    const payment=integer(input.payment);
    const customerId=integer(input.customer_id);
    const cart=parseCart(input.cart);
    if(!cart.length)throw new HttpError(422,'Hóa đơn không thể thanh toán khi giỏ hàng trống.');
    if(![1,2,3].includes(payment))throw new HttpError(422,'Vui lòng chọn phương thức thanh toán.');
    if(!Number.isSafeInteger(customerId)||customerId<0)throw new HttpError(422,'Khách hàng không hợp lệ.');
    const ids=cart.map(line=>integer(line.id));
    if(ids.some(id=>!Number.isSafeInteger(id)||id<=0)||new Set(ids).size!==ids.length)throw new HttpError(422,'Danh sách sản phẩm không hợp lệ.');

    try{
      const result=await transaction(async connection=>{
        const details=[];
        const [activePromotions]=await connection.query(
          `SELECT MaKM,TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu
           FROM KHUYEN_MAI
           WHERE CURDATE() BETWEEN NgayBD AND NgayKT
           ORDER BY PhanTramGiam DESC,MaKM ASC
           FOR UPDATE`
        );
        const activeProductPromotionIds=activePromotions
          .filter(promotion=>Number(promotion.FK_MaLoaiKM)===2)
          .map(promotion=>Number(promotion.MaKM));
        const promotionProducts=new Map();
        if(activeProductPromotionIds.length){
          const placeholders=activeProductPromotionIds.map(()=>'?').join(',');
          const [productRows]=await connection.execute(
            `SELECT FK_MaKM,FK_MaSP FROM CHI_TIET_KM_SAN_PHAM WHERE FK_MaKM IN (${placeholders})`,
            activeProductPromotionIds
          );
          for(const row of productRows){
            const promotionId=Number(row.FK_MaKM);
            if(!promotionProducts.has(promotionId))promotionProducts.set(promotionId,new Set());
            promotionProducts.get(promotionId).add(Number(row.FK_MaSP));
          }
        }

        for(let index=0;index<cart.length;index++){
          const quantity=integer(cart[index].qty);
          if(!Number.isSafeInteger(quantity)||quantity<=0)throw new HttpError(422,'Số lượng mua không hợp lệ.');
          const [products]=await connection.execute(
            `SELECT MaSP,TenSP,GiaBan,SoLuongTon,HanSuDung,FK_MaTrangThaiSP
             FROM SAN_PHAM WHERE MaSP=? FOR UPDATE`,
            [ids[index]]
          );
          const product=products[0];
          if(!product)throw new HttpError(422,'Sản phẩm không tồn tại.');
          if(Number(product.FK_MaTrangThaiSP)!==1)throw new HttpError(422,'Sản phẩm đang ngừng bán.');
          const today=new Date().toISOString().slice(0,10);
          if(product.HanSuDung&&product.HanSuDung<today)throw new HttpError(422,'Sản phẩm đã quá hạn sử dụng.');
          if(quantity>Number(product.SoLuongTon))throw new HttpError(422,'Số lượng mua vượt tồn kho.');
          const price=Number(product.GiaBan);
          const lineTotal=price*quantity;
          if(!Number.isSafeInteger(lineTotal))throw new HttpError(422,'Giá trị sản phẩm vượt giới hạn.');
          details.push({
            id:Number(product.MaSP),
            qty:quantity,
            price,
            discount:0,
            line_total:lineTotal,
            promotion_id:null,
          });
        }

        const grossSubtotal=details.reduce((sum,detail)=>sum+detail.line_total,0);
        if(!Number.isSafeInteger(grossSubtotal))throw new HttpError(422,'Tổng tiền đơn hàng vượt giới hạn.');
        const productPromotionValues=new Map();
        for(const promotion of activePromotions){
          if(Number(promotion.FK_MaLoaiKM)!==2)continue;
          const promotionId=Number(promotion.MaKM);
          const targets=promotionProducts.get(promotionId)||new Set();
          const eligibleValue=details.reduce((sum,detail)=>
            targets.has(detail.id)?sum+detail.line_total:sum,0);
          productPromotionValues.set(promotionId,eligibleValue);
        }
        for(const detail of details){
          const bestProductPromotion=activePromotions.find(promotion=>
            Number(promotion.FK_MaLoaiKM)===2&&
            promotionProducts.get(Number(promotion.MaKM))?.has(detail.id)&&
            (productPromotionValues.get(Number(promotion.MaKM))||0)>=Number(promotion.GiaTriDonToiThieu||0)
          );
          if(bestProductPromotion){
            detail.discount=Math.floor(detail.line_total*Number(bestProductPromotion.PhanTramGiam)/100);
            detail.line_total-=detail.discount;
            detail.promotion_id=Number(bestProductPromotion.MaKM);
          }
        }

        const subtotal=details.reduce((sum,detail)=>sum+detail.line_total,0);
        const bestInvoicePromotion=activePromotions.find(promotion=>
          Number(promotion.FK_MaLoaiKM)===1&&
          subtotal>=Number(promotion.GiaTriDonToiThieu||0)
        )||null;
        const invoiceDiscount=bestInvoicePromotion
          ?Math.floor(subtotal*Number(bestInvoicePromotion.PhanTramGiam)/100)
          :0;
        const total=subtotal-invoiceDiscount;
        if(!Number.isSafeInteger(total)||total<0)throw new HttpError(422,'Tổng thanh toán không hợp lệ.');
        if(customerId>0){
          const [customers]=await connection.execute('SELECT MaKH FROM KHACH_HANG WHERE MaKH=? FOR UPDATE',[customerId]);
          if(!customers.length)throw new HttpError(422,'Không tìm thấy khách hàng.');
        }
        const invoicePromotionId=bestInvoicePromotion?Number(bestInvoicePromotion.MaKM):null;
        const [invoice]=await connection.execute(
          `INSERT INTO HOA_DON(NgayLap,FK_MaKH,FK_MaNV,FK_MaPhuongThuc,FK_MaTrangThaiHD,FK_MaKM,
           TongTienHang,TienGiamHoaDon,TongThanhToan) VALUES(NOW(),?,?,?,?,?,?,?,?)`,
          [customerId>0?customerId:null,user.id,payment,1,invoicePromotionId,subtotal,invoiceDiscount,total]
        );
        for(const detail of details){
          await connection.execute(
            `INSERT INTO CHI_TIET_HOA_DON(FK_SoHD,FK_MaSP,FK_MaKM,SoLuong,DonGia,TienGiam,ThanhTien)
             VALUES(?,?,?,?,?,?,?)`,
            [invoice.insertId,detail.id,detail.promotion_id,detail.qty,detail.price,detail.discount,detail.line_total]
          );
          await connection.execute('UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon-?,NgayCapNhatTon=NOW() WHERE MaSP=?',[detail.qty,detail.id]);
        }
        const points=Math.floor(total/100);
        if(customerId>0)await connection.execute('UPDATE KHACH_HANG SET DiemTichLuy=DiemTichLuy+? WHERE MaKH=?',[points,customerId]);
        return {invoice_id:invoice.insertId,total,points:customerId>0?points:0};
      });
      return res.json({success:true,...result});
    }catch(error){
      if(error instanceof HttpError)throw error;
      throw new HttpError(422,'Không thể hoàn tất hóa đơn.');
    }
  }

  if(action==='invoices'){
    requireRole(user,['Nhân viên bán hàng','Quản lý','Quản trị']);
    const number=text(input.number);
    const phone=text(input.phone);
    const from=text(input.from);
    const to=text(input.to);
    let sql=
      `SELECT hd.SoHD,hd.NgayLap,COALESCE(kh.TenKH,'Khách vãng lai') AS TenKH,
              COALESCE(kh.SDT,'') AS SDT,nv.TenNV,pt.TenPhuongThuc,tt.TenTrangThaiHD,
              hd.TongTienHang,hd.TienGiamHoaDon,hd.TongThanhToan,FLOOR(hd.TongThanhToan/100) AS DiemTichLuy
       FROM HOA_DON hd JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
       JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
       JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
       LEFT JOIN KHACH_HANG kh ON kh.MaKH=hd.FK_MaKH WHERE 1=1`;
    const params=[];
    if(number!==''&&/^\d+$/.test(number)){sql+=' AND hd.SoHD=?';params.push(Number(number));}
    if(phone!==''){sql+=' AND kh.SDT LIKE ?';params.push('%'+phone+'%');}
    if(from!==''&&to!==''){
      if(!validDate(from)||!validDate(to)||from>to)throw new HttpError(422,'Khoảng ngày hóa đơn không hợp lệ.');
      sql+=' AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?';params.push(from,to);
    }
    sql+=' ORDER BY hd.NgayLap DESC';
    const [items]=await pool.execute(sql,params);
    const detailSql=
      `SELECT sp.TenSP,ct.SoLuong,ct.DonGia,(ct.SoLuong*ct.DonGia) AS TienHang,
              ct.TienGiam,ct.ThanhTien
       FROM CHI_TIET_HOA_DON ct JOIN SAN_PHAM sp ON sp.MaSP=ct.FK_MaSP
       WHERE ct.FK_SoHD=? ORDER BY sp.TenSP`;
    for(const item of items){
      const [details]=await pool.execute(detailSql,[Number(item.SoHD)]);
      item.ChiTiet=details;
      item.DiemTichLuy=Math.floor(Number(item.TongThanhToan)/100);
    }
    return res.json({success:true,items});
  }

  if(action==='report'){
    requireRole(user,['Quản lý','Quản trị']);
    const from=text(input.from);
    const to=text(input.to);
    if(!validDate(from)||!validDate(to)||from>to)throw new HttpError(422,'Khoảng ngày báo cáo không hợp lệ.');
    const [summaryRows]=await pool.execute(
      `SELECT COUNT(*) AS invoiceCount,COALESCE(SUM(hd.TongThanhToan),0) AS revenue
       FROM HOA_DON hd
       JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
       WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?`,
      [from,to]
    );
    const [payments]=await pool.execute(
      `SELECT pt.MaPhuongThuc,pt.TenPhuongThuc,COUNT(*) AS invoiceCount,
              COALESCE(SUM(hd.TongThanhToan),0) AS revenue
       FROM HOA_DON hd JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
       JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
       WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?
       GROUP BY pt.MaPhuongThuc,pt.TenPhuongThuc ORDER BY pt.MaPhuongThuc`,
      [from,to]
    );
    const [daily]=await pool.execute(
      `SELECT DATE_FORMAT(hd.NgayLap,'%Y-%m-%d') AS date,COUNT(*) AS invoiceCount,
              COALESCE(SUM(hd.TongThanhToan),0) AS revenue
       FROM HOA_DON hd
       WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?
       GROUP BY DATE(hd.NgayLap) ORDER BY DATE(hd.NgayLap)`,
      [from,to]
    );
    return res.json({success:true,summary:summaryRows[0],payments,daily});
  }

  if(action==='shift'){
    const date=text(input.date);
    const from=text(input.from);
    const to=text(input.to);
    let employee=integer(input.employee);
    if(!validDate(date)||!/^\d{2}:\d{2}$/.test(from)||!/^\d{2}:\d{2}$/.test(to)||to<=from){
      throw new HttpError(422,'Ngày hoặc khoảng giờ ca không hợp lệ.');
    }
    if(!Number.isSafeInteger(employee)||employee<0)throw new HttpError(422,'Nhân viên không hợp lệ.');
    if(user.role==='Nhân viên bán hàng')employee=Number(user.id);
    let sql=
      `SELECT nv.MaNV,nv.TenNV,COUNT(*) AS invoiceCount,
              COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=1 THEN hd.TongThanhToan ELSE 0 END),0) AS cash,
              COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=2 THEN hd.TongThanhToan ELSE 0 END),0) AS eWallet,
              COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=3 THEN hd.TongThanhToan ELSE 0 END),0) AS card,
              COALESCE(SUM(hd.TongThanhToan),0) AS total
       FROM HOA_DON hd JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
       JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
       JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
       WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)=?
         AND TIME(hd.NgayLap)>=? AND TIME(hd.NgayLap)<=?`;
    const params=[date,from+':00',to+':00'];
    if(employee>0){sql+=' AND nv.MaNV=?';params.push(employee);}
    sql+=' GROUP BY nv.MaNV,nv.TenNV ORDER BY nv.TenNV';
    const [items]=await pool.execute(sql,params);
    return res.json({success:true,items});
  }

  throw new HttpError(404,'Thao tác không được hỗ trợ.');
}

app.get('/health',async(req,res,next)=>{
  try{
    await getPool().query('SELECT 1');
    res.json({success:true,status:'ok'});
  }catch(error){
    next(error);
  }
});

app.post('/api',upload.single('image'),(req,res,next)=>{
  const execute=()=>actionHandler(req,res).catch(next);
  if(text(req.body?.action)==='login')return loginLimiter(req,res,execute);
  return execute();
});

app.use((req,res)=>{
  res.status(404).json({success:false,message:'Không tìm thấy đường dẫn.'});
});

app.use((error,req,res,next)=>{
  if(res.headersSent)return next(error);
  const status=Number(error.status)||(
    error instanceof multer.MulterError&&error.code==='LIMIT_FILE_SIZE'?413:500
  );
  const message=status===500?'Máy chủ không thể hoàn tất yêu cầu.':error.message;
  if(status===500)console.error('API error:',error.message);
  res.status(status).json({success:false,message});
});

app.listen(port,'0.0.0.0',()=>{
  console.log(`BHX Node API listening on port ${port}`);
});
