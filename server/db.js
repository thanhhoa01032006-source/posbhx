const mysql = require('mysql2/promise');

let pool;

function getConnectionOptions(){
  const connectionUrl=process.env.MYSQL_URL||process.env.DATABASE_URL;
  if(connectionUrl){
    const url=new URL(connectionUrl);
    if(!['mysql:','mariadb:'].includes(url.protocol))throw new Error('MYSQL_URL must use the mysql:// scheme.');
    return {
      host:url.hostname,
      port:Number(url.port||3306),
      user:decodeURIComponent(url.username),
      password:decodeURIComponent(url.password),
      database:decodeURIComponent(url.pathname.replace(/^\/+/,'')),
    };
  }

  const options={
    host:process.env.MYSQLHOST||process.env.DB_HOST,
    port:Number(process.env.MYSQLPORT||process.env.DB_PORT||3306),
    user:process.env.MYSQLUSER||process.env.DB_USER,
    password:process.env.MYSQLPASSWORD??process.env.DB_PASSWORD??'',
    database:process.env.MYSQLDATABASE||process.env.DB_NAME,
  };
  const missing=['host','user','database'].filter(key=>!options[key]);
  if(missing.length)throw new Error('Missing MySQL configuration: '+missing.join(', '));
  return options;
}

function getPool(){
  if(!pool){
    pool=mysql.createPool({
      ...getConnectionOptions(),
      charset:'utf8mb4',
      dateStrings:true,
      decimalNumbers:false,
      enableKeepAlive:true,
      connectionLimit:10,
      queueLimit:0,
      waitForConnections:true,
    });
  }
  return pool;
}

async function closePool(){
  if(pool){
    const currentPool=pool;
    pool=undefined;
    await currentPool.end();
  }
}

module.exports={getPool,closePool};
