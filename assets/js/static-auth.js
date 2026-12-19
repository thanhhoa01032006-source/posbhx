(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.BHXStaticAuth=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const iterations=120000;
  const encoder=new TextEncoder();

  function toHex(bytes){
    return Array.from(bytes,value=>value.toString(16).padStart(2,'0')).join('');
  }

  function fromHex(value){
    return Uint8Array.from(value.match(/.{2}/g),byte=>parseInt(byte,16));
  }

  function requireCrypto(cryptoProvider){
    if(!cryptoProvider?.subtle||typeof cryptoProvider.getRandomValues!=='function'){
      throw new Error('Trình duyệt không hỗ trợ lưu tài khoản demo an toàn.');
    }
  }

  async function derive(password,salt,rounds,cryptoProvider){
    const key=await cryptoProvider.subtle.importKey(
      'raw',encoder.encode(password),'PBKDF2',false,['deriveBits']
    );
    const bits=await cryptoProvider.subtle.deriveBits({
      name:'PBKDF2',salt,iterations:rounds,hash:'SHA-256'
    },key,256);
    return toHex(new Uint8Array(bits));
  }

  async function createPasswordCredential(password,cryptoProvider=globalThis.crypto){
    requireCrypto(cryptoProvider);
    if(typeof password!=='string')throw new Error('Mật khẩu không hợp lệ.');
    const saltBytes=cryptoProvider.getRandomValues(new Uint8Array(16));
    const salt=toHex(saltBytes);
    return {
      version:1,
      algorithm:'PBKDF2-SHA-256',
      iterations,
      salt,
      hash:await derive(password,saltBytes,iterations,cryptoProvider)
    };
  }

  async function verifyPassword(password,credential,cryptoProvider=globalThis.crypto){
    requireCrypto(cryptoProvider);
    if(typeof password!=='string'||!credential||credential.version!==1||
      credential.algorithm!=='PBKDF2-SHA-256'||
      !Number.isInteger(credential.iterations)||credential.iterations<100000||credential.iterations>500000||
      !/^[a-f0-9]{32}$/i.test(credential.salt||'')||
      !/^[a-f0-9]{64}$/i.test(credential.hash||''))return false;
    const candidate=await derive(
      password,fromHex(credential.salt),credential.iterations,cryptoProvider
    );
    let difference=0;
    for(let i=0;i<candidate.length;i++)difference|=candidate.charCodeAt(i)^credential.hash.charCodeAt(i);
    return difference===0;
  }

  return Object.freeze({createPasswordCredential,verifyPassword});
});
