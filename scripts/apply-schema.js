require('dotenv').config();

const fs=require('node:fs');
const path=require('node:path');
const readline=require('node:readline/promises');
const {stdin,stdout}=require('node:process');
const {getPool,closePool}=require('../server/db');

async function main(){
  const source=fs.readFileSync(path.join(__dirname,'..','database.sql'),'utf8');
  const statements=source.split(';')
    .map(statement=>statement.trim())
    .filter(statement=>statement&&!/^(CREATE\s+DATABASE|USE\s+)/i.test(statement));
  const pool=getPool();
  const database=process.env.MYSQLDATABASE||process.env.DB_NAME||'configured MySQL database';
  const [existingTables]=await pool.query('SHOW TABLES');
  if(existingTables.length)throw new Error(`Database "${database}" already contains tables. Refusing to modify it.`);
  const prompt=readline.createInterface({input:stdin,output:stdout});
  const answer=(await prompt.question(`Initialize tables in "${database}"? This is for an empty database only. Type YES to continue: `)).trim();
  prompt.close();
  if(answer!=='YES')throw new Error('Schema setup cancelled.');

  const connection=await pool.getConnection();
  try{
    for(const statement of statements)await connection.query(statement);
  }finally{
    connection.release();
  }
  console.log(`Created ${statements.length} schema and seed statements in ${database}.`);
}

main().catch(error=>{
  console.error(error.message);
  process.exitCode=1;
}).finally(closePool);
