const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const staticAuth=require('../assets/js/static-auth');

const appSource=fs.readFileSync(path.join(__dirname,'../assets/js/app.js'),'utf8');

function createStaticApp(storage,staticData){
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
    window:{BHX_API_BASE_URL:'',BHXStaticAuth:localAuth,STATIC_DEMO_DATA:staticData},
    location:{protocol:'file:',hostname:''},
    document:{addEventListener(){},getElementById,querySelector(){return getElementById('cartPanel')},querySelectorAll(){return []}},
    localStorage:storage,
    sessionStorage:{getItem(){return null},setItem(){},removeItem(){}},
    FormData:TestFormData
  };
  vm.createContext(context);
  vm.runInContext(`${appSource}
    globalThis.__testHooks={staticApiFallback,login,cartTotals,normalizePromotion,drawCart,drawProducts,getExpiryWarning,reportTable,getReportStatistics,loadRolePermissions,getVisibleNavItems,setReportState(value){reportState=value},setPromotions(items){promotions=items},setCart(items){cart=items}};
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

test('editing an employee updates the username and password used for login',async()=>{
  const storage=createStorage();
  const first=createStaticApp(storage);
  const employee={name:'Demo Staff',phone:'0987654321',address:'',username:'oldstaff',password:'Old@123',role:'Nhân viên bán hàng',status:1};
  const saved=await first.hooks.staticApiFallback('employee_save',employee);

  await first.hooks.staticApiFallback('employee_update',{
    id:saved.id,name:employee.name,phone:employee.phone,address:'',
    username:'newstaff',password:'',status:1
  });

  const second=createStaticApp(storage);
  const employees=await second.hooks.staticApiFallback('employees');
  assert.equal(employees.items.find(item=>item.MaNV===saved.id).TenDangNhap,'newstaff');
  await second.hooks.login({preventDefault(){},target:{values:{username:'newstaff',password:'Old@123'}}});
  assert.equal(JSON.parse(storage.getItem('bhxCurrentUser')).username,'newstaff');

  await second.hooks.staticApiFallback('employee_update',{
    id:saved.id,name:employee.name,phone:employee.phone,address:'',
    username:'newstaff',password:'Changed@456',status:1
  });
  assert.equal(storage.getItem('bhxStaticAccounts').includes('Changed@456'),false);

  const third=createStaticApp(storage);
  await third.hooks.login({preventDefault(){},target:{values:{username:'newstaff',password:'Old@123'}}});
  assert.equal(third.elements.get('loginError').textContent,'Tên đăng nhập hoặc mật khẩu không đúng.');

  await third.hooks.login({preventDefault(){},target:{values:{username:'newstaff',password:'Changed@456'}}});
  assert.equal(JSON.parse(storage.getItem('bhxCurrentUser')).username,'newstaff');
});

test('saved role permissions control sales and manager navigation',async()=>{
  const storage=createStorage();
  const app=createStaticApp(storage);
  await app.hooks.loadRolePermissions();
  const visibleKeys=user=>JSON.parse(JSON.stringify(app.hooks.getVisibleNavItems(user).map(([key])=>key)));
  assert.deepEqual(visibleKeys({role:'Nhân viên bán hàng'}),['pos','products','customers','invoices']);
  assert.deepEqual(visibleKeys({role:'Quản lý'}),[
    'pos','products','categories','promotions','employees','customers','invoices','reports'
  ]);

  await app.hooks.staticApiFallback('permission_save',{role:1,functions:[1,6]});
  await app.hooks.loadRolePermissions();
  assert.deepEqual(visibleKeys({role:'Nhân viên bán hàng'}),['pos','invoices']);
  await assert.rejects(
    app.hooks.staticApiFallback('permission_save',{role:2,functions:[1,2,3,4,6,7,9]}),
    /cần giữ quyền truy cập Nhân viên/
  );
});

test('static reports return daily revenue for the selected date range',async()=>{
  const staticData={
    days:['2026-12-13','2026-12-14','2026-12-15'],
    reports:{
      '2026-12-13':{summary:{invoiceCount:2,revenue:120000},payments:[{MaPhuongThuc:1,TenPhuongThuc:'Tiền mặt',invoiceCount:2,revenue:120000}]},
      '2026-12-14':{summary:{invoiceCount:1,revenue:45000},payments:[{MaPhuongThuc:2,TenPhuongThuc:'Ví điện tử',invoiceCount:1,revenue:45000}]},
      '2026-12-15':{summary:{invoiceCount:3,revenue:200000},payments:[{MaPhuongThuc:3,TenPhuongThuc:'Thẻ ngân hàng',invoiceCount:3,revenue:200000}]}
    }
  };
  const app=createStaticApp(createStorage(),staticData);
  const result=await app.hooks.staticApiFallback('report',{from:'2026-12-13',to:'2026-12-14'});

  assert.equal(result.summary.invoiceCount,3);
  assert.equal(result.summary.revenue,165000);
  assert.deepEqual(JSON.parse(JSON.stringify(result.daily)),[
    {date:'2026-12-13',invoiceCount:2,revenue:120000},
    {date:'2026-12-14',invoiceCount:1,revenue:45000}
  ]);
  app.hooks.setReportState({summary:result.summary,payments:result.payments,daily:result.daily});
  const statistics=app.hooks.getReportStatistics();
  assert.equal(statistics.averageInvoice,55000);
  assert.equal(statistics.bestDay.date,'2026-12-13');
  const html=app.hooks.reportTable(result.summary,result.payments,result.daily);
  assert.match(html,/Biểu đồ doanh thu theo ngày/);
  assert.match(html,/report-day-bar/);
  assert.match(html,/report-payment-bar wallet/);
});

test('static invoice loading adds points without recalculating customer tiers',async()=>{
  const app=createStaticApp(createStorage(),{
    invoices:{
      '2026-12-19':[
        {TenKH:'Nguyễn Thị Lan',SDT:'0901234567',DiemTichLuy:20000}
      ]
    }
  });
  const customers=(await app.hooks.staticApiFallback('customers')).items;
  const customer=customers.find(item=>item.MaKH===1);

  assert.equal(customer.DiemTichLuy,20000);
  assert.equal(customer.TenHang,'Bạc');
});

test('static checkout accumulates points but leaves customer tier unchanged',async()=>{
  const storage=createStorage();
  const app=createStaticApp(storage);
  const result=await app.hooks.staticApiFallback('checkout',{
    cart:[{id:1,name:'Gạo ST25 5kg',price:145000,qty:2}],
    customer_id:2,
    payment:1
  });
  const customer=JSON.parse(storage.getItem('bhxStaticCustomers')).find(item=>item.MaKH===2);

  assert.equal(result.success,true);
  assert.equal(result.points,2900);
  assert.equal(customer.DiemTichLuy,11100);
  assert.equal(customer.TenHang,'Chưa có hạng');
});

test('static checkout rejects a product changed to stopped status',async()=>{
  const storage=createStorage();
  const app=createStaticApp(storage);
  await app.hooks.staticApiFallback('product_update',{
    id:1,status:'Ngừng bán'
  });

  await assert.rejects(
    app.hooks.staticApiFallback('checkout',{
      cart:[{id:1,name:'Gạo ST25 5kg',price:145000,qty:1}],
      customer_id:0,
      payment:1
    }),
    /đang ngừng bán/
  );
});

test('static product fixtures expose expiry dates and reject expired items',async()=>{
  const app=createStaticApp(createStorage());
  const result=await app.hooks.staticApiFallback('products');
  assert.equal(result.items.length,75);
  assert.equal(result.items.every(item=>{
    const expiry=String(item.HanSuDung||'');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(expiry))return false;
    const date=new Date(`${expiry}T00:00:00Z`);
    return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===expiry;
  }),true);

  await assert.rejects(
    app.hooks.staticApiFallback('checkout',{
      cart:[{id:8,name:'Bánh mì gối 350g',price:28000,qty:1}],
      customer_id:0,
      payment:1
    }),
    /đã quá hạn sử dụng/
  );
});

test('new products cannot use an expiry on or before today',async()=>{
  const app=createStaticApp(createStorage());
  const now=new Date();
  const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  const yesterdayDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
  const yesterday=[yesterdayDate.getFullYear(),String(yesterdayDate.getMonth()+1).padStart(2,'0'),String(yesterdayDate.getDate()).padStart(2,'0')].join('-');
  const tomorrowDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const tomorrow=[tomorrowDate.getFullYear(),String(tomorrowDate.getMonth()+1).padStart(2,'0'),String(tomorrowDate.getDate()).padStart(2,'0')].join('-');
  const product={
    name:'Sản phẩm test hạn sử dụng',
    barcode:'8935000099999',
    category:1,
    price:10000,
    unit:'gói',
    status:'Đang bán',
    min_stock:0
  };

  await assert.rejects(
    app.hooks.staticApiFallback('product_save',{...product,expiry:yesterday}),
    /phải sau ngày hiện tại/
  );
  await assert.rejects(
    app.hooks.staticApiFallback('product_save',{...product,expiry:today}),
    /phải sau ngày hiện tại/
  );
  const saved=await app.hooks.staticApiFallback('product_save',{...product,expiry:tomorrow});
  assert.equal(saved.success,true);
});

test('existing expired products can be stopped without changing expiry',async()=>{
  const app=createStaticApp(createStorage());
  const now=new Date();
  const yesterdayDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
  const yesterday=[yesterdayDate.getFullYear(),String(yesterdayDate.getMonth()+1).padStart(2,'0'),String(yesterdayDate.getDate()).padStart(2,'0')].join('-');
  const updated=await app.hooks.staticApiFallback('product_update',{
    id:8,
    status:'Ngừng bán',
    expiry:yesterday
  });
  const product=(await app.hooks.staticApiFallback('products')).items.find(item=>item.MaSP===8);
  assert.equal(updated.success,true);
  assert.equal(product.TenTrangThaiSP,'Ngừng bán');
  assert.equal(product.HanSuDung,yesterday);
});

test('stock receipts cannot use an expiry on or before today',async()=>{
  const app=createStaticApp(createStorage());
  const now=new Date();
  const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  const yesterdayDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
  const yesterday=[yesterdayDate.getFullYear(),String(yesterdayDate.getMonth()+1).padStart(2,'0'),String(yesterdayDate.getDate()).padStart(2,'0')].join('-');
  const tomorrowDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const tomorrow=[tomorrowDate.getFullYear(),String(tomorrowDate.getMonth()+1).padStart(2,'0'),String(tomorrowDate.getDate()).padStart(2,'0')].join('-');

  await assert.rejects(
    app.hooks.staticApiFallback('receipt',{product_id:1,quantity:1,expiry:yesterday}),
    /phải sau ngày hiện tại/
  );
  await assert.rejects(
    app.hooks.staticApiFallback('receipt',{product_id:1,quantity:1,expiry:today}),
    /phải sau ngày hiện tại/
  );
  const saved=await app.hooks.staticApiFallback('receipt',{product_id:1,quantity:1,expiry:tomorrow});
  assert.equal(saved.success,true);
});

test('expiry warning uses the 7-day boundary',()=>{
  const app=createStaticApp(createStorage());
  const expired=app.hooks.getExpiryWarning('2026-12-26','2026-12-26');
  const soon=app.hooks.getExpiryWarning('2027-01-02','2026-12-26');
  const outside=app.hooks.getExpiryWarning('2027-01-03','2026-12-26');
  assert.equal(expired.label,'Đã hết hạn');
  assert.equal(expired.className,'red');
  assert.equal(soon.label,'Sắp hết hạn');
  assert.equal(soon.className,'orange');
  assert.equal(outside,null);
});

test('checkout auto-applies the best eligible product and invoice promotions',async()=>{
  const storage=createStorage();
  const app=createStaticApp(storage);
  const date=new Date();
  const today=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const yesterdayDate=new Date(date.getFullYear(),date.getMonth(),date.getDate()-1);
  const yesterday=[yesterdayDate.getFullYear(),String(yesterdayDate.getMonth()+1).padStart(2,'0'),String(yesterdayDate.getDate()).padStart(2,'0')].join('-');
  const normalize=app.hooks.normalizePromotion;
  const offers=[
    {MaKM:1,TenKM:'Mì giảm 10%',TenLoaiKM:'Giảm theo sản phẩm',PhanTramGiam:10,NgayBD:today,NgayKT:today,SanPham:[{MaSP:5,TenSP:'Mì Hảo Hảo'}]},
    {MaKM:2,TenKM:'Mì giảm 15%',TenLoaiKM:'Giảm theo sản phẩm',PhanTramGiam:15,GiaTriDonToiThieu:240551,NgayBD:today,NgayKT:today,SanPham:[{MaSP:5,TenSP:'Mì Hảo Hảo'},{MaSP:31,TenSP:'Mì Omachi'}]},
    {MaKM:3,TenKM:'Mì giảm 90% đã hết hạn',TenLoaiKM:'Giảm theo sản phẩm',PhanTramGiam:90,NgayBD:yesterday,NgayKT:yesterday,SanPham:[{MaSP:5,TenSP:'Mì Hảo Hảo'}]},
    {MaKM:4,TenKM:'Đơn giảm 5%',TenLoaiKM:'Giảm theo hóa đơn',PhanTramGiam:5,GiaTriDonToiThieu:100000,NgayBD:today,NgayKT:today,SanPham:[]},
    {MaKM:5,TenKM:'Đơn giảm 10%',TenLoaiKM:'Giảm theo hóa đơn',PhanTramGiam:10,GiaTriDonToiThieu:205000,NgayBD:today,NgayKT:today,SanPham:[]}
  ].map(normalize);
  const cart=[
    {id:5,name:'Mì Hảo Hảo tôm chua cay',categoryId:5,category:'Mì & ăn liền',price:4501,qty:51},
    {id:31,name:'Mì Omachi',categoryId:5,category:'Mì & ăn liền',price:11000,qty:1},
    {id:32,name:'Mì 3 Miền',categoryId:5,category:'Mì & ăn liền',price:1000,qty:1},
    {id:6,name:'Dầu ăn Neptune',categoryId:6,category:'Dầu ăn & gia vị',price:10000,qty:1}
  ];
  const totals=app.hooks.cartTotals(
    cart,offers,today
  );
  assert.equal(totals.subtotal,251551);
  assert.equal(totals.linePromotions[0].id,2);
  assert.equal(totals.lineDiscounts[0],34432);
  assert.equal(totals.linePromotions[1].id,2);
  assert.equal(totals.lineDiscounts[1],1650);
  assert.equal(totals.linePromotions[2],null);
  assert.equal(totals.lineDiscounts[2],0);
  assert.equal(totals.productDiscount,36082);
  assert.equal(totals.discountedSubtotal,215469);
  assert.equal(totals.invoicePromotion.id,5);
  assert.equal(totals.invoiceDiscount,21546);
  assert.equal(totals.total,193923);

  const belowThreshold=app.hooks.cartTotals(
    [{id:5,categoryId:5,category:'Mì & ăn liền',price:4501,qty:50}],
    offers,today
  );
  assert.equal(belowThreshold.linePromotions[0].id,1);
  assert.equal(belowThreshold.lineDiscounts[0],22505);
  assert.equal(belowThreshold.invoicePromotion.id,4);
  assert.equal(belowThreshold.invoiceDiscount,10127);

  const beforeStart=app.hooks.cartTotals(cart,offers,'2026-01-01');
  assert.equal(beforeStart.productDiscount,0);
  assert.equal(beforeStart.invoiceDiscount,0);

  app.hooks.setPromotions(offers.map(promo=>[
    promo.code,promo.name,promo.type,`${promo.percent}%`,'','','',
    promo.minimum,promo.id,promo.productIds,promo.productNames,promo.from,promo.to
  ]));
  app.hooks.setCart([cart[0]]);
  app.hooks.drawCart();
  const cartItemsHtml=app.elements.get('cartItems').innerHTML;
  const cartSummaryHtml=app.elements.get('cartSummary').innerHTML;
  assert.doesNotMatch(cartItemsHtml,/KM Mì giảm|cart-promotion-/);
  assert.match(cartSummaryHtml,/KM Mì giảm 10%/);
  assert.match(cartSummaryHtml,/Mì Hảo Hảo/);
});

test('static product promotions accept and retain a zero minimum threshold',async()=>{
  const app=createStaticApp(createStorage());
  const today=new Date().toISOString().slice(0,10);
  const result=await app.hooks.staticApiFallback('promotion_save',{
    name:'Không yêu cầu ngưỡng',
    type:2,
    percent:8,
    minimum:0,
    from:today,
    to:today,
    product_ids:[5]
  });
  const saved=(await app.hooks.staticApiFallback('promotions')).items.find(promo=>promo.MaKM===result.id);
  assert.equal(saved.GiaTriDonToiThieu,0);
});
