const {createHmac,timingSafeEqual}=require('node:crypto');

const TOKEN_LIFETIME_SECONDS=8*60*60;

function encodeJson(value){
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function sign(value,secret){
  return createHmac('sha256',secret).update(value).digest('base64url');
}

function createToken(user,secret,now=Date.now()){
  if(!secret)throw new Error('JWT_SECRET is required.');
  const issuedAt=Math.floor(now/1000);
  const header=encodeJson({alg:'HS256',typ:'JWT'});
  const payload=encodeJson({
    sub:String(user.id),
    user,
    iat:issuedAt,
    exp:issuedAt+TOKEN_LIFETIME_SECONDS,
  });
  const unsigned=header+'.'+payload;
  return unsigned+'.'+sign(unsigned,secret);
}

function verifyToken(token,secret,now=Date.now()){
  if(typeof token!=='string'||!secret)return null;
  const parts=token.split('.');
  if(parts.length!==3)return null;
  const unsigned=parts[0]+'.'+parts[1];
  const expected=Buffer.from(sign(unsigned,secret));
  const received=Buffer.from(parts[2]);
  if(expected.length!==received.length||!timingSafeEqual(expected,received))return null;

  try{
    const header=JSON.parse(Buffer.from(parts[0],'base64url').toString('utf8'));
    const payload=JSON.parse(Buffer.from(parts[1],'base64url').toString('utf8'));
    if(header.alg!=='HS256'||!payload.user||!Number.isFinite(payload.exp))return null;
    if(payload.exp<=Math.floor(now/1000))return null;
    return payload.user;
  }catch{
    return null;
  }
}

function normalizeBcryptHash(hash){
  return typeof hash==='string'&&hash.startsWith('$2y$')?'$2b$'+hash.slice(4):hash;
}

module.exports={createToken,verifyToken,normalizeBcryptHash,TOKEN_LIFETIME_SECONDS};
