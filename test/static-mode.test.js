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
    globalThis.__testHooks={staticApiFallback,login,promotionEligibility,cartTotals,setPromotions(items){promotions=items}};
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

test('a product promotion saves its category and minimum and can be repaired',async()=>{
  const storage=createStorage();
  const today=new Date();
  const from=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
  const toDate=new Date(today.getFullYear(),today.getMonth()+1,0);
  const to=[toDate.getFullYear(),String(toDate.getMonth()+1).padStart(2,'0'),String(toDate.getDate()).padStart(2,'0')].join('-');
  const fromDisplay=from.split('-').reverse().join('/');
  const toDisplay=to.split('-').reverse().join('/');
  storage.setItem('bhxStaticPromotions',JSON.stringify([
    ['KM003','Giảm giá mì tôm hảo hảo','Giảm theo sản phẩm','10%',fromDisplay,toDisplay,'Đang hiệu lực',0,3,[],[],from,to]
  ]));
  const app=createStaticApp(storage);
  app.hooks.setPromotions(JSON.parse(storage.getItem('bhxStaticPromotions')));
  const updated=await app.hooks.staticApiFallback('promotion_update',{
    id:3,
    name:'Giảm giá mì tôm hảo hảo',
    type:2,
    percent:10,
    minimum:200000,
    from,
    to,
    category_ids:[5]
  });
  assert.equal(updated.success,true);

  const stored=JSON.parse(storage.getItem('bhxStaticPromotions'));
  const promotion=stored.find(item=>Number(item[8])===3);
  assert.equal(promotion[7],200000);
  assert.deepEqual(promotion[9],[5]);
  assert.deepEqual(promotion[10],['Mì & ăn liền']);

  const eligible=app.hooks.promotionEligibility({
    id:3,type:'Giảm theo sản phẩm',minimum:200000,percent:10,
    categoryIds:[5],categoryNames:['Mì & ăn liền'],from,to
  },[{id:5,categoryId:5,category:'Mì & ăn liền',price:4500,qty:51}]);
  assert.equal(eligible.eligible,true);
  const totals=app.hooks.cartTotals(
    [{id:5,categoryId:5,category:'Mì & ăn liền',price:4500,qty:51}],
    {id:3,type:'Giảm theo sản phẩm',minimum:200000,percent:10,categoryIds:[5],categoryNames:['Mì & ăn liền'],from,to}
  );
  assert.equal(totals.productDiscount,22950);
  assert.equal(totals.total,206550);
  const belowMinimum=app.hooks.promotionEligibility({
    id:3,type:'Giảm theo sản phẩm',minimum:200000,percent:10,
    categoryIds:[5],categoryNames:['Mì & ăn liền'],from,to
  },[{id:5,categoryId:5,category:'Mì & ăn liền',price:4500,qty:44}]);
  assert.equal(belowMinimum.eligible,false);
});
