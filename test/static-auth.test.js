const test=require('node:test');
const assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto');
const {createPasswordCredential,verifyPassword}=require('../assets/js/static-auth');

test('stores a salted password credential and verifies only the matching password',async()=>{
  const first=await createPasswordCredential('secret-pass',webcrypto);
  const second=await createPasswordCredential('secret-pass',webcrypto);

  assert.notEqual(first.salt,second.salt);
  assert.notEqual(first.hash,second.hash);
  assert.equal(JSON.stringify(first).includes('secret-pass'),false);
  assert.equal(await verifyPassword('secret-pass',first,webcrypto),true);
  assert.equal(await verifyPassword('wrong-pass',first,webcrypto),false);
});

test('rejects malformed or unsupported password credentials',async()=>{
  assert.equal(await verifyPassword('secret-pass',{version:2},webcrypto),false);
});
