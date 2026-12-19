const test=require('node:test');
const assert=require('node:assert/strict');
const bcrypt=require('bcryptjs');
const {createToken,verifyToken,normalizeBcryptHash,TOKEN_LIFETIME_SECONDS}=require('../server/auth');

test('signed API token carries the user and expires after its lifetime',()=>{
  const now=Date.UTC(2026,0,1);
  const user={id:7,username:'staff',name:'Staff',role:'Quản lý'};
  const token=createToken(user,'test-secret',now);

  assert.deepEqual(verifyToken(token,'test-secret',now),user);
  assert.equal(verifyToken(token,'test-secret',now+TOKEN_LIFETIME_SECONDS*1000),null);
});

test('rejects a token with a changed signature or secret',()=>{
  const token=createToken({id:1,username:'admin',name:'Admin',role:'Quản trị'},'secret-a');
  const changed=token.slice(0,-1)+(token.endsWith('a')?'b':'a');

  assert.equal(verifyToken(changed,'secret-a'),null);
  assert.equal(verifyToken(token,'secret-b'),null);
});

test('verifies PHP-style bcrypt hashes in Node',async()=>{
  const nodeHash=await bcrypt.hash('test-password',4);
  const phpHash=nodeHash.replace(/^\$2[ab]\$/,'$2y$');

  assert.equal(await bcrypt.compare('test-password',normalizeBcryptHash(phpHash)),true);
  assert.equal(normalizeBcryptHash('$2b$already-supported'),'$2b$already-supported');
});
