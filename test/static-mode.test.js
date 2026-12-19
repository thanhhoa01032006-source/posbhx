const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const staticAuth=require('../assets/js/static-auth');

const appSource=fs.readFileSync(path.join(__dirname,'../assets/js/app.js'),'utf8');

function createStaticApp(storage){
  const elements=new Map();
  function getElementById(id){
    if(!elements.has(id)){
      elements.set(id,{
        textContent:'',
        classList:{add(){},remove(){}}
      });
    }
    return elements.get(id);
  }
  const localAuth={
    createPasswordCredential:password=>staticAuth.createPasswordCredential(password,webcrypto),
    verifyPassword:(password,credential)=>staticAuth.verifyPassword(password,credential,webcrypto)
  };
  class TestFormData{
    constructor(form){this.values=form.values}
    append(){}
    get(key){return this.values[key]??null}
  }
  const context={
    window:{BHX_API_BASE_URL:'',BHXStaticAuth:localAuth},
    location:{protocol:'file:',hostname:''},
    document:{addEventListener(){},getElementById,querySelector(){return getElementById('cartPanel')}},
    localStorage:storage,
    sessionStorage:{getItem(){return null},setItem(){},removeItem(){}},
    FormData:TestFormData
  };
  vm.createContext(context);
  vm.runInContext(`${appSource}
    globalThis.__testHooks={staticApiFallback,login};
    globalThis.renderNav=()=>{};
    globalThis.navigate=()=>{};
    globalThis.loadDatabaseData=()=>{};
  `,context);
  return {hooks:context.__testHooks,elements};
}

function createStorage(){
  const values=new Map();
  return {
    getItem:key=>values.has(key)?values.get(key):null,
    setItem:(key,value)=>values.set(key,String(value)),
    removeItem:key=>values.delete(key)
  };
}

test('a static employee account survives reload and can log in again',async()=>{
  const storage=createStorage();
  const first=createStaticApp(storage);
  const employee={name:'Demo Staff',phone:'0987654321',address:'',username:'newstaff',password:'Strong@123',role:'Nhân viên bán hàng',status:1};

  const saved=await first.hooks.staticApiFallback('employee_save',employee);
  assert.equal(saved.id,4);
  assert.equal(storage.getItem('bhxStaticAccounts').includes(employee.password),false);

  const second=createStaticApp(storage);
  const employees=await second.hooks.staticApiFallback('employees');
  assert.equal(employees.items.find(item=>item.TenDangNhap===employee.username).TenNV,employee.name);

  await second.hooks.login({preventDefault(){},target:{values:{username:employee.username,password:'Wrong@123'}}});
  assert.equal(second.elements.get('loginError').textContent,'Tên đăng nhập hoặc mật khẩu không đúng.');

  await second.hooks.login({preventDefault(){},target:{values:{username:employee.username,password:employee.password}}});
  assert.equal(second.elements.get('userName').textContent,employee.name);
  assert.equal(JSON.parse(storage.getItem('bhxCurrentUser')).username,employee.username);
});
