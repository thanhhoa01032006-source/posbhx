const icons = {
  pos:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h3"/></svg>',
  products:'<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4-8 4-8-4Z"/><path d="M4 7v10l8 4 8-4V7M12 11v10"/></svg>',
  categories:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  promo:'<svg viewBox="0 0 24 24"><path d="M20 13l-7 7-9-9V4h7l9 9Z"/><circle cx="8" cy="8" r="1"/></svg>',
  employees:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2-7 6-7s6 3 6 7M16 4c3 0 4 2 4 4s-1 4-4 4M17 14c3 0 4 2 4 5"/></svg>',
  customers:'<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20c0-4 2-7 6-7s6 3 6 7M14 15c3 0 5 2 5 5"/></svg>',
  invoices:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  report:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  shift:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></svg>'
};

const navItems = [
  ['pos','Bán hàng','pos'],['products','Sản phẩm','products'],['categories','Danh mục','categories'],
  ['promotions','Khuyến mãi','promo'],['employees','Nhân viên','employees'],['customers','Khách hàng','customers'],['invoices','Hóa đơn','invoices'],
  ['reports','Báo cáo','report']
];
const permissionFeatures=[
  {id:1,key:'pos',name:'Bán hàng'},{id:2,key:'products',name:'Sản phẩm'},
  {id:3,key:'categories',name:'Danh mục'},{id:4,key:'promotions',name:'Khuyến mãi'},
  {id:5,key:'employees',name:'Nhân viên'},{id:9,key:'customers',name:'Khách hàng'},
  {id:6,key:'invoices',name:'Hóa đơn'},{id:7,key:'reports',name:'Báo cáo'}
];
const defaultRolePermissions={
  1:[1,2,6,9],
  2:[1,2,3,4,5,6,7,9]
};
let rolePermissions={
  1:[...defaultRolePermissions[1]],
  2:[...defaultRolePermissions[2]]
};
let products = [{"id":1,"barcode":"8935000001001","name":"Gạo ST25 5kg","category":"Gạo & thực phẩm khô","price":145000,"stock":32,"min":10,"unit":"túi","status":"Đang bán","image":"assets/images/default.svg"},{"id":2,"barcode":"8935000001002","name":"Nước suối Aquafina 1.5L","category":"Nước giải khát","price":12000,"stock":18,"min":20,"unit":"chai","status":"Đang bán","image":"assets/images/default.svg"},{"id":3,"barcode":"8935000001003","name":"Trứng gà hộp 10 quả","category":"Trứng & thịt","price":38000,"stock":45,"min":15,"unit":"hộp","status":"Đang bán","image":"assets/images/default.svg"},{"id":4,"barcode":"8935000001004","name":"Sữa tươi Vinamilk 1L","category":"Sữa & sữa chua","price":35000,"stock":8,"min":12,"unit":"hộp","status":"Đang bán","image":"assets/images/default.svg"},{"id":5,"barcode":"8935000001005","name":"Mì Hảo Hảo tôm chua cay","category":"Mì & ăn liền","price":4500,"stock":120,"min":30,"unit":"gói","status":"Đang bán","image":"assets/images/default.svg"},{"id":6,"barcode":"8935000001006","name":"Dầu ăn Neptune 1L","category":"Dầu ăn & gia vị","price":62000,"stock":14,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/default.svg"},{"id":7,"barcode":"8935000001007","name":"Coca-Cola lon 330ml","category":"Nước giải khát","price":10000,"stock":0,"min":20,"unit":"lon","status":"Đang bán","image":"assets/images/default.svg"},{"id":8,"barcode":"8935000001008","name":"Bánh mì gối 350g","category":"Bánh & bơ sữa","price":28000,"stock":22,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/default.svg"},{"id":9,"barcode":"8935000001009","name":"Rau cải xanh 500g","category":"Rau củ quả","price":18000,"stock":5,"min":8,"unit":"gói","status":"Đang bán","image":"assets/images/default.svg"},{"id":10,"barcode":"8935000002001","name":"4 túi gạo thơm đặc sản Neptune ST25 5kg","category":"Gạo & thực phẩm khô","price":636000,"stock":28,"min":10,"unit":"túi","status":"Đang bán","image":"assets/images/8935000002001.webp"},{"id":11,"barcode":"8935000002002","name":"Gạo dẻo thơm Gạo Ơi túi 2kg","category":"Gạo & thực phẩm khô","price":39000,"stock":24,"min":10,"unit":"túi","status":"Đang bán","image":"assets/images/8935000002002.webp"},{"id":12,"barcode":"8935000002003","name":"5 túi gạo dẻo thơm Bách hoá XANH 5kg","category":"Gạo & thực phẩm khô","price":495000,"stock":20,"min":10,"unit":"túi","status":"Đang bán","image":"assets/images/8935000002003.webp"},{"id":13,"barcode":"8935000002004","name":"Nước suối Aquafina 500ml","category":"Nước giải khát","price":5000,"stock":80,"min":20,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002004.jpg"},{"id":14,"barcode":"8935000002005","name":"Nước suối Lavie 500ml","category":"Nước giải khát","price":5000,"stock":75,"min":20,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002005.webp"},{"id":15,"barcode":"8935000002006","name":"Nước suối Satori 500ml","category":"Nước giải khát","price":5000,"stock":70,"min":20,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002006.jpg"},{"id":16,"barcode":"8935000002007","name":"Coca-Cola chai 1.5L","category":"Nước giải khát","price":18000,"stock":50,"min":15,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002007.webp"},{"id":17,"barcode":"8935000002008","name":"Pepsi lon 330ml","category":"Nước giải khát","price":10000,"stock":60,"min":15,"unit":"lon","status":"Đang bán","image":"assets/images/8935000002008.webp"},{"id":18,"barcode":"8935000002009","name":"Sprite lon 330ml","category":"Nước giải khát","price":10000,"stock":55,"min":15,"unit":"lon","status":"Đang bán","image":"assets/images/8935000002009.webp"},{"id":19,"barcode":"8935000002010","name":"Trà xanh C2 hương chanh 455ml","category":"Nước giải khát","price":11000,"stock":65,"min":15,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002010.webp"},{"id":20,"barcode":"8935000002011","name":"Nước bù khoáng Number 1","category":"Nước giải khát","price":8000,"stock":55,"min":15,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002011.jpg"},{"id":21,"barcode":"8935000002012","name":"Lốc 6 chai nước tăng lực Sting hương dâu 500ml","category":"Nước giải khát","price":12000,"stock":50,"min":15,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002012.webp"},{"id":22,"barcode":"8935000002013","name":"Red Bull lon","category":"Nước giải khát","price":12000,"stock":45,"min":15,"unit":"lon","status":"Đang bán","image":"assets/images/8935000002013.webp"},{"id":23,"barcode":"8935000002014","name":"Trà chanh Tea Plus Yuzu chai 1 lít","category":"Nước giải khát","price":16000,"stock":50,"min":15,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002014.webp"},{"id":24,"barcode":"8935000002015","name":"Lốc 4 hộp sữa lúa mạch có đường Milo 110ml","category":"Sữa & sữa chua","price":21000,"stock":40,"min":12,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002015.webp"},{"id":25,"barcode":"8935000002016","name":"Sữa tươi tiệt trùng có đường TH true MILK bịch 220ml","category":"Sữa & sữa chua","price":9700,"stock":50,"min":12,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002016.webp"},{"id":26,"barcode":"8935000002017","name":"Sữa dinh dưỡng có đường Vinamilk bịch 220ml","category":"Sữa & sữa chua","price":8400,"stock":48,"min":12,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002017.webp"},{"id":27,"barcode":"8935000002018","name":"Sữa đặc có đường Ông Thọ Đỏ tuýp 165g","category":"Sữa & sữa chua","price":20000,"stock":30,"min":10,"unit":"lon","status":"Đang bán","image":"assets/images/8935000002018.webp"},{"id":28,"barcode":"8935000002019","name":"Lốc 4 hộp sữa chua ăn ít đường Nutimilk 100g","category":"Sữa & sữa chua","price":27500,"stock":45,"min":12,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002019.webp"},{"id":29,"barcode":"8935000002020","name":"Lốc 5 chai sữa uống lên men Yakult 65ml","category":"Sữa & sữa chua","price":24000,"stock":35,"min":10,"unit":"lốc","status":"Đang bán","image":"assets/images/8935000002020.jpg"},{"id":30,"barcode":"8935000002021","name":"Lốc 4 hộp sữa chua ít đường TH True Yogurt 100g","category":"Sữa & sữa chua","price":30500,"stock":35,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002021.webp"},{"id":31,"barcode":"8935000002022","name":"Mì khoai tây Omachi tôm chua cay Thái ly 66g","category":"Mì & ăn liền","price":11000,"stock":90,"min":30,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002022.webp"},{"id":32,"barcode":"8935000002023","name":"Mì 3 Miền Tôm sú chua cay nam bộ gói 75g","category":"Mì & ăn liền","price":5300,"stock":100,"min":30,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002023.webp"},{"id":33,"barcode":"8935000002024","name":"Mì Kokomi tôm chua cay chanh ớt gói 75g","category":"Mì & ăn liền","price":4700,"stock":95,"min":30,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002024.webp"},{"id":34,"barcode":"8935000002025","name":"Mì Modern lẩu Thái tôm ly 67g","category":"Mì & ăn liền","price":9100,"stock":80,"min":30,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002025.webp"},{"id":35,"barcode":"8935000002026","name":"Phở bò Vifon gói 90g (có gói thịt thật)","category":"Mì & ăn liền","price":18900,"stock":60,"min":20,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002026.webp"},{"id":36,"barcode":"8935000002027","name":"Nước mắm Nam Ngư Phú Quốc đậm đặc 32 độ đạm chai 500ml","category":"Dầu ăn & gia vị","price":71000,"stock":35,"min":10,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002027.webp"},{"id":37,"barcode":"8935000002028","name":"Nước tương Chinsu 500ml","category":"Dầu ăn & gia vị","price":24000,"stock":40,"min":10,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002028.webp"},{"id":38,"barcode":"8935000002029","name":"Tương ớt Cholimex 270g","category":"Dầu ăn & gia vị","price":13700,"stock":42,"min":10,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002029.webp"},{"id":39,"barcode":"8935000002030","name":"Tương ớt Chinsu 250g","category":"Dầu ăn & gia vị","price":18000,"stock":44,"min":10,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002030.webp"},{"id":40,"barcode":"8935000002031","name":"Hạt nêm Knorr thịt thăn, xương ống, tủy gói 400g","category":"Dầu ăn & gia vị","price":39500,"stock":38,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002031.webp"},{"id":41,"barcode":"8935000002032","name":"Bột ngọt hạt lớn Ajinomoto gói 454g","category":"Dầu ăn & gia vị","price":37000,"stock":36,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002032.webp"},{"id":42,"barcode":"8935000002033","name":"Đường thiên nhiên Biên Hòa 1kg","category":"Dầu ăn & gia vị","price":38000,"stock":45,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002033.webp"},{"id":43,"barcode":"8935000002034","name":"Muối sấy I-ốt Sosal Group gói 1kg","category":"Dầu ăn & gia vị","price":8000,"stock":50,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002034.webp"},{"id":44,"barcode":"8935000002035","name":"Nước mắm cao đạm Liên Thành nhãn bạc 30 độ đạm chai 500ml","category":"Dầu ăn & gia vị","price":75000,"stock":25,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002035.webp"},{"id":45,"barcode":"8935000002036","name":"Ngũ cốc dinh dưỡng VinaCafé B_fast bịch 500g","category":"Ăn sáng & ngũ cốc","price":70500,"stock":35,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002036.webp"},{"id":46,"barcode":"8935000002037","name":"Bột ngũ cốc ăn kiêng Việt Đài gói 525g","category":"Ăn sáng & ngũ cốc","price":95000,"stock":20,"min":8,"unit":"bịch","status":"Đang bán","image":"assets/images/8935000002037.webp"},{"id":47,"barcode":"8935000002038","name":"Yến mạch nguyên chất Yumfood hũ 800g","category":"Ăn sáng & ngũ cốc","price":139000,"stock":18,"min":8,"unit":"hũ","status":"Đang bán","image":"assets/images/8935000002038.webp"},{"id":48,"barcode":"8935000002039","name":"Bánh quy nhân kem vani Oreo gói 105g","category":"Bánh kẹo","price":26000,"stock":48,"min":12,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002039.webp"},{"id":49,"barcode":"8935000002040","name":"Bánh chocopie Orion hộp 217.8g (6 cái)","category":"Bánh kẹo","price":28000,"stock":30,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002040.webp"},{"id":50,"barcode":"8935000002041","name":"Bánh cracker vị rau AFC Dinh Dưỡng hộp 172g","category":"Bánh kẹo","price":31000,"stock":32,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002041.webp"},{"id":51,"barcode":"8935000002042","name":"Kẹo mềm hương trái cây Alpenliebe 2Chew gói 84g","category":"Bánh kẹo","price":18900,"stock":50,"min":12,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002042.webp"},{"id":52,"barcode":"8935000002043","name":"Kẹo ngậm không đường Mentos hương đào bạc hà hũ 17.5g","category":"Bánh kẹo","price":20000,"stock":55,"min":12,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002043.webp"},{"id":53,"barcode":"8935000002044","name":"Trà Lipton Ice Tea chanh mật ong hộp 224g (16 gói x 12g)","category":"Trà & cà phê","price":39000,"stock":35,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002044.webp"},{"id":54,"barcode":"8935000002045","name":"Trà Cozy hương đào hộp 50g (25 gói x 2g)","category":"Trà & cà phê","price":34500,"stock":30,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002045.webp"},{"id":55,"barcode":"8935000002046","name":"Cà phê sữa G7 3 in 1 800g","category":"Trà & cà phê","price":177000,"stock":30,"min":10,"unit":"hộp","status":"Đang bán","image":"assets/images/8935000002046.webp"},{"id":56,"barcode":"8935000002047","name":"Cà phê sữa Highlands 235ml","category":"Trà & cà phê","price":15800,"stock":25,"min":8,"unit":"lon","status":"Đang bán","image":"assets/images/8935000002047.webp"},{"id":57,"barcode":"8935000002048","name":"Nước giặt OMO Matic Comfort cửa trước hương oải hương thư thái túi 2.1kg","category":"Vệ sinh gia đình","price":115000,"stock":22,"min":8,"unit":"túi","status":"Đang bán","image":"assets/images/8935000002048.webp"},{"id":58,"barcode":"8935000002049","name":"Nước giặt Ariel chuyên gia cửa trước hương sen nhài túi 3.05kg","category":"Vệ sinh gia đình","price":179000,"stock":20,"min":8,"unit":"túi","status":"Đang bán","image":"assets/images/8935000002049.webp"},{"id":59,"barcode":"8935000002050","name":"Nước rửa chén Sunlight khử mùi tanh matcha trà Nhật túi 1.9 lít","category":"Vệ sinh gia đình","price":55000,"stock":35,"min":10,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002050.webp"},{"id":60,"barcode":"8935000002051","name":"Nước xả vải Comfort hoa trắng tinh khôi túi 2.3 lít","category":"Vệ sinh gia đình","price":159000,"stock":25,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002051.webp"},{"id":61,"barcode":"8935000002052","name":"Nước xả vải Gift hương nước hoa Dreamy túi 3.2kg","category":"Vệ sinh gia đình","price":18000,"stock":20,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002052.webp"},{"id":62,"barcode":"8935000002053","name":"Nước rửa tay Lifebuoy bạc bảo vệ chai 450ml","category":"Chăm sóc cá nhân","price":74000,"stock":28,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002053.webp"},{"id":63,"barcode":"8935000002054","name":"Sữa tắm serum Dove Pro-Ceramide Radiance sáng da rạng rỡ hoa Sakura & muối hồng 500g","category":"Chăm sóc cá nhân","price":162000,"stock":24,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002054.webp"},{"id":64,"barcode":"8935000002055","name":"Dầu gội hương nước hoa Romano Classic tóc chắc khoẻ 180g","category":"Chăm sóc cá nhân","price":77500,"stock":20,"min":8,"unit":"chai","status":"Đang bán","image":"assets/images/8935000002055.webp"},{"id":65,"barcode":"8935000002056","name":"Kem đánh răng P/S trắng răng muối hồng và hoa cúc 230g","category":"Chăm sóc cá nhân","price":32000,"stock":45,"min":10,"unit":"tuýp","status":"Đang bán","image":"assets/images/8935000002056.webp"},{"id":66,"barcode":"8935000002057","name":"Kem đánh răng Colgate MaxFresh tinh chất than tre cho hơi thở thơm mát và làm trắng răng 225g tặng bàn chải đánh răng lông mềm","category":"Chăm sóc cá nhân","price":45000,"stock":40,"min":10,"unit":"tuýp","status":"Đang bán","image":"assets/images/8935000002057.webp"},{"id":67,"barcode":"8935000002058","name":"Dao cạo râu Gillette Vector 3","category":"Chăm sóc cá nhân","price":42000,"stock":15,"min":5,"unit":"cái","status":"Đang bán","image":"assets/images/8935000002058.webp"},{"id":68,"barcode":"8935000002059","name":"Nước xả cho bé Comfort với công thức riêng dịu nhẹ cho da nhạy cảm 10 góix20ml","category":"Chăm sóc cá nhân","price":21000,"stock":18,"min":5,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002059.webp"},{"id":69,"barcode":"8935000002060","name":"Băng vệ sinh Diana Super Night 4 miếng","category":"Chăm sóc cá nhân","price":22500,"stock":30,"min":8,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002060.webp"},{"id":70,"barcode":"8935000002061","name":"10 cuộn giấy vệ sinh Bless You À La Vie 2 lớp","category":"Giấy & khăn","price":99000,"stock":30,"min":10,"unit":"cuộn","status":"Đang bán","image":"assets/images/8935000002061.webp"},{"id":71,"barcode":"8935000002062","name":"K10 gói khăn giấy bỏ túi Pulppy 3 lớp 10 tờ","category":"Giấy & khăn","price":23000,"stock":40,"min":10,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002062.webp"},{"id":72,"barcode":"8935000002063","name":"Vỉ 4 viên pin tiểu AAA Panasonic Alkaline LR03T/4BPKV (LR03T/4B-V)","category":"Điện gia dụng","price":63000,"stock":25,"min":8,"unit":"vỉ","status":"Đang bán","image":"assets/images/8935000002063.webp"},{"id":73,"barcode":"8935000002064","name":"Thịt đùi heo C.P","category":"Thịt & đông lạnh","price":29400,"stock":20,"min":8,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002064.webp"},{"id":74,"barcode":"8935000002065","name":"Ba chỉ bò Mỹ Hot pot An Gia Food gói 250g","category":"Thịt & đông lạnh","price":125000,"stock":15,"min":5,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002065.webp"},{"id":75,"barcode":"8935000002066","name":"Cá basa phi lê đông lạnh","category":"Thịt & đông lạnh","price":33750,"stock":12,"min":5,"unit":"gói","status":"Đang bán","image":"assets/images/8935000002066.webp"}];
const staticProductExpiries={
  1:'2028-12-31',2:'2027-12-31',3:'2027-01-15',4:'2027-01-20',5:'2027-12-31',
  6:'2028-06-30',7:'2027-12-31',8:'2026-12-25',9:'2026-12-24',
  10:'2028-12-31',11:'2028-12-31',12:'2028-12-31',
  13:'2027-12-31',14:'2027-12-31',15:'2027-12-31',16:'2027-12-31',
  17:'2027-12-31',18:'2027-12-31',19:'2027-12-31',20:'2027-12-31',
  21:'2027-12-31',22:'2027-12-31',23:'2027-12-31',24:'2027-06-30',
  25:'2027-01-20',26:'2027-01-20',27:'2028-06-30',28:'2027-01-10',
  29:'2027-01-15',30:'2027-01-15',31:'2027-12-31',32:'2027-12-31',
  33:'2027-12-31',34:'2027-12-31',35:'2027-12-31',36:'2028-06-30',
  37:'2028-06-30',38:'2028-06-30',39:'2028-06-30',40:'2028-06-30',
  41:'2028-06-30',42:'2028-06-30',43:'2028-06-30',44:'2028-06-30',
  45:'2027-12-31',46:'2027-12-31',47:'2027-12-31',48:'2027-12-31',
  49:'2027-12-31',50:'2027-12-31',51:'2027-12-31',52:'2027-12-31',
  53:'2028-06-30',54:'2028-06-30',55:'2028-06-30',56:'2028-06-30',
  57:'2028-12-31',58:'2028-12-31',59:'2028-12-31',60:'2028-12-31',
  61:'2028-12-31',62:'2028-12-31',63:'2028-12-31',64:'2028-12-31',
  65:'2028-12-31',66:'2028-12-31',67:'2028-12-31',68:'2028-12-31',
  69:'2028-12-31',70:'2029-12-31',71:'2029-12-31',72:'2029-12-31',
  73:'2027-01-02',74:'2027-01-03',75:'2027-03-31'
};
products.forEach(product=>{product.expiry=staticProductExpiries[product.id]||'';});
let cart = [];
let currentPage = 'pos';
let currentPayment = 'Tiền mặt';
const staticImageOverrides={
  1:'assets/images/8935000001001.webp',
  2:'assets/images/8935000001002.webp',
  3:'assets/images/8935000001003.webp',
  4:'assets/images/8935000001004.webp',
  5:'assets/images/8935000001005.webp',
  6:'assets/images/8935000001006.webp',
  7:'assets/images/8935000001007.webp',
  8:'assets/images/8935000001008.webp',
  9:'assets/images/8935000001009.webp'
};
let categories = [
  'Gạo & thực phẩm khô','Nước giải khát','Trứng & thịt','Sữa & sữa chua','Mì & ăn liền',
  'Dầu ăn & gia vị','Ăn sáng & ngũ cốc','Bánh kẹo','Trà & cà phê','Vệ sinh gia đình',
  'Chăm sóc cá nhân','Giấy & khăn','Điện gia dụng','Thịt & đông lạnh','Bánh & bơ sữa','Rau củ quả'
];
let categoryRows=[];
let promotions = [
  ['KM001','Giảm giá Aquafina 1.5L','Giảm theo sản phẩm','10%', '01/12/2026','31/12/2026','Đang hiệu lực',0,1,[2],['Nước suối Aquafina 1.5L'],'2026-12-01','2026-12-31'],
  ['KM002','Mua từ 500 nghìn','Giảm theo hóa đơn','5%', '01/12/2026','31/12/2026','Đang hiệu lực',500000,2,[],[],'2026-12-01','2026-12-31']
];
const staticPromotionTargetVersion='product-v1';
if(localStorage.getItem('bhxStaticPromotionTargetVersion')!==staticPromotionTargetVersion){
  try{
    const savedPromotions=JSON.parse(localStorage.getItem('bhxStaticPromotions')||'null');
    if(Array.isArray(savedPromotions)){
      localStorage.setItem('bhxStaticPromotions',JSON.stringify(savedPromotions.map(promotion=>[
        ...promotion.slice(0,9),[],[],...promotion.slice(11)
      ])));
    }
    localStorage.setItem('bhxStaticPromotionTargetVersion',staticPromotionTargetVersion);
  }catch(error){
    throw new Error('Không thể cập nhật phạm vi khuyến mãi đã lưu trên trình duyệt.');
  }
}
let employees = [
  ['NV001','Nguyễn Minh Quản','0901111111','72 Vạn Kiếp, Bình Thạnh, TP.HCM','Quản lý','Đang làm việc'],
  ['NV002','Trần Thu Hằng','0902222222','72 Vạn Kiếp, Bình Thạnh, TP.HCM','Nhân viên bán hàng','Đang làm việc'],
  ['NV003','Lê Quốc Bảo','0903333333','72 Vạn Kiếp, Bình Thạnh, TP.HCM','Nhân viên bán hàng','Thử việc']
];
const staticBaseEmployees=employees.map(employee=>employee.slice());
const demoUsers={
  quanly:{id:1,username:'quanly',name:'Nguyễn Minh Quản',role:'Quản lý'},
  nhanvien:{id:2,username:'nhanvien',name:'Trần Thu Hằng',role:'Nhân viên bán hàng'}
};
const staticAccountKey='bhxStaticAccounts';
let paidInvoices = [
  ['HD000128','23/07/2026 08:42','Nguyễn Thị Lan','Trần Thu Hằng','Tiền mặt','275.025 ₫','Đã thanh toán'],
  ['HD000127','23/07/2026 08:18','Khách vãng lai','Trần Thu Hằng','Ví điện tử','96.500 ₫','Đã thanh toán'],
  ['HD000126','22/07/2026 20:11','Phạm Minh Châu','Nguyễn Minh Quản','Thẻ ngân hàng','1.285.000 ₫','Đã thanh toán']
];
let staticCustomers=[
  {MaKH:1,TenKH:'Nguyễn Thị Lan',SDT:'0901234567',DiemTichLuy:12500,TenHang:'Bạc'},
  {MaKH:2,TenKH:'Trần Văn Hùng',SDT:'0912345678',DiemTichLuy:8200,TenHang:'Chưa có hạng'},
  {MaKH:3,TenKH:'Lê Minh Châu',SDT:'0923456789',DiemTichLuy:33400,TenHang:'Vàng'}
];
try{
  const savedCustomers=JSON.parse(localStorage.getItem('bhxStaticCustomers')||'null');
  if(Array.isArray(savedCustomers)&&savedCustomers.length)staticCustomers=savedCustomers;
}catch{}

function syncStaticCustomersFromInvoices(){
  const demo=window.STATIC_DEMO_DATA;
  if(!demo?.invoices)return;
  const totals={};
  Object.values(demo.invoices).forEach(dayInvoices=>{
    (dayInvoices||[]).forEach(invoice=>{
      if(invoice.TenKH && invoice.TenKH!=='Khách vãng lai'){
        const key=(invoice.SDT||invoice.TenKH).trim();
        if(!totals[key])totals[key]={TenKH:invoice.TenKH,SDT:invoice.SDT||'',points:0};
        totals[key].points+=Number(invoice.DiemTichLuy||0);
      }
    });
  });
  Object.values(totals).forEach(customer=>{
    let existing=staticCustomers.find(c=>c.TenKH===customer.TenKH||(customer.SDT&&c.SDT===customer.SDT));
    if(!existing){
      existing={MaKH:staticCustomers.length+1,TenKH:customer.TenKH,SDT:customer.SDT,DiemTichLuy:0,TenHang:'Chưa có hạng'};
      staticCustomers.push(existing);
    }
    existing.DiemTichLuy=customer.points;
  });
  localStorage.setItem('bhxStaticCustomers',JSON.stringify(staticCustomers));
}
syncStaticCustomersFromInvoices();
let reportState={summary:{invoiceCount:0,revenue:0},payments:[],daily:[]};
function getSavedProductImages(){
  try{return JSON.parse(localStorage.getItem('bhxProductImages')||'{}')}catch{return {}}
}
function saveProductImage(barcode,dataUrl){
  // Ảnh sản phẩm được lưu trong MySQL; không dùng LocalStorage làm nguồn dữ liệu.
}
function getProductImage(p){
  const override=staticImageOverrides[p.id];
  if(override)return override;
  if(typeof p.image!=='string'||!p.image)return '';
  if(p.image.startsWith('data:image/')||p.image.startsWith('assets/images/')||p.image.startsWith('images/'))return p.image;
  return '';
}

function formatMoney(n){return new Intl.NumberFormat('vi-VN').format(n)+' ₫'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}

function configuredApiBaseUrl(){
  return typeof window.BHX_API_BASE_URL==='string'?window.BHX_API_BASE_URL.trim().replace(/\/+$/,''):'';
}
function hasRemoteApi(){
  return configuredApiBaseUrl()!=='';
}
function apiEndpoint(){
  return hasRemoteApi()?configuredApiBaseUrl()+'/api':'api.php';
}
function usesStaticData(){
  return typeof location!=='undefined'&&(location.protocol==='file:'||(location.hostname.endsWith('.github.io')&&!hasRemoteApi()));
}
function readStaticAccounts(){
  const saved=localStorage.getItem(staticAccountKey);
  if(saved===null)return [];
  try{
    const accounts=JSON.parse(saved);
    if(!Array.isArray(accounts))throw new Error();
    return accounts;
  }catch{
    throw new Error('Dữ liệu tài khoản trên trình duyệt bị lỗi. Hãy sao lưu hoặc xóa dữ liệu trang rồi tạo lại tài khoản.');
  }
}
function writeStaticAccounts(accounts){
  localStorage.setItem(staticAccountKey,JSON.stringify(accounts));
}
function permissionRoleId(user){
  if(user?.role==='Nhân viên bán hàng')return 1;
  if(user?.role==='Quản lý')return 2;
  return 0;
}
function getVisibleNavItems(user){
  if(user?.role==='Quản trị')return navItems;
  const roleId=permissionRoleId(user);
  if(!roleId)return navItems;
  const enabled=new Set(rolePermissions[roleId]||[]);
  return navItems.filter(([key])=>permissionFeatures.some(feature=>feature.key===key&&enabled.has(feature.id)));
}
async function loadRolePermissions(){
  const result=await apiPost('permissions');
  if(!Array.isArray(result.items))throw new Error('Máy chủ trả dữ liệu phân quyền không hợp lệ.');
  const loaded={};
  result.items.forEach(item=>{
    const roleId=Number(item.MaNhom);
    if(![1,2].includes(roleId))return;
    if(!loaded[roleId])loaded[roleId]=[];
    if(item.MaChucNang!==null&&item.MaChucNang!==undefined){
      const functionId=Number(item.MaChucNang);
      if(functionId===8)return;
      if(!permissionFeatures.some(feature=>feature.id===functionId)){
        throw new Error('Dữ liệu phân quyền chứa chức năng không hợp lệ.');
      }
      loaded[roleId].push(functionId);
    }
  });
  if(loaded[2]&&!loaded[2].includes(5)){
    throw new Error('Nhóm Quản lý cần quyền Nhân viên để duy trì quản lý phân quyền. Hãy chạy migration database.');
  }
  rolePermissions={...rolePermissions,...Object.fromEntries(
    Object.entries(loaded).map(([roleId,functionIds])=>[roleId,[...new Set(functionIds)]])
  )};
}
async function startUserSession(user){
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('userName').textContent=user.name;
  document.getElementById('userRole').textContent=user.role;
  document.getElementById('userAvatar').textContent=user.role==='Quản trị'?'QT':user.role==='Quản lý'?'QL':'NV';
  localStorage.setItem('bhxCurrentUser',JSON.stringify(user));
  try{await loadRolePermissions()}
  catch(error){toast(error.message,true)}
  renderNav(user);
  navigate(getVisibleNavItems(user)[0]?.[0]||'pos');
  loadDatabaseData();
}

function init(){
  const savedStaticProducts=JSON.parse(localStorage.getItem('bhxStaticProducts')||'null');
  if(Array.isArray(savedStaticProducts)&&savedStaticProducts.length)products=savedStaticProducts.map(p=>({...p}));
  const savedStaticCategories=JSON.parse(localStorage.getItem('bhxStaticCategories')||'null');
  if(Array.isArray(savedStaticCategories))categories=savedStaticCategories;
  const savedStaticPromotions=JSON.parse(localStorage.getItem('bhxStaticPromotions')||'null');
  if(Array.isArray(savedStaticPromotions))promotions=savedStaticPromotions;
  const savedStaticEmployees=JSON.parse(localStorage.getItem('bhxStaticEmployees')||'{}');
  staticBaseEmployees.forEach((employee,index)=>{
    const saved=savedStaticEmployees[String(index+1)];
    if(Array.isArray(saved))staticBaseEmployees[index]=saved;
  });
  const app=document.getElementById('app');
  if(app && !app.classList.contains('hidden')){
    const currentUser=JSON.parse(localStorage.getItem('bhxCurrentUser')||'{}');
    renderNav(currentUser);
    loadDatabaseData();
  }
  document.getElementById('loginForm').addEventListener('submit',login);
  document.getElementById('togglePassword').addEventListener('click',()=>{
    const input=document.getElementById('password');
    input.type=input.type==='password'?'text':'password';
  });
  document.getElementById('logoutButton').addEventListener('click',logout);
  if(app && !app.classList.contains('hidden')) navigate(currentPage);
  if(hasRemoteApi())restoreRemoteSession();
}
async function restoreRemoteSession(){
  if(!sessionStorage.getItem('bhxApiToken'))return;
  try{
    const result=await apiPost('session');
    await startUserSession(result.user);
  }catch(error){
    sessionStorage.removeItem('bhxApiToken');
    localStorage.removeItem('bhxCurrentUser');
    document.getElementById('loginError').textContent=error.message;
  }
}

async function login(e){
  e.preventDefault();
  const fd=new FormData(e.target); fd.append('action','login');
  const username=fd.get('username');
  const password=fd.get('password');
  if(typeof password==='string'&&(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password))){
    document.getElementById('loginError').textContent='Tên đăng nhập hoặc mật khẩu không đúng.';
    return;
  }
  if(usesStaticData()){
    try{
      const account=readStaticAccounts().find(item=>item.username===username);
      if(account&&[1,2].includes(Number(account.status))&&
        await window.BHXStaticAuth.verifyPassword(password,account.passwordCredential)){
        await startUserSession({id:account.id,username:account.username,name:account.name,role:account.role});
        return;
      }
      const demoUser=demoUsers[username];
      const demoAccountOverridden=demoUser&&readStaticAccounts().some(item=>Number(item.id)===Number(demoUser.id));
      if(password==='Bhx@123'&&demoUser&&!demoAccountOverridden){
        await startUserSession(demoUsers[username]);
        return;
      }
      document.getElementById('loginError').textContent='Tên đăng nhập hoặc mật khẩu không đúng.';
    }catch(error){
      document.getElementById('loginError').textContent=error.message||'Không thể đăng nhập trên trình duyệt này.';
    }
    return;
  }
  try{
    const res=await fetch(apiEndpoint(),{method:'POST',body:fd});
    const data=await res.json();
    if(!data.success){document.getElementById('loginError').textContent=data.message;return}
    if(hasRemoteApi()){
      if(typeof data.token!=='string'||!data.token)throw new Error('Node API chưa trả về phiên đăng nhập hợp lệ.');
      sessionStorage.setItem('bhxApiToken',data.token);
    }
    await startUserSession(data.user);
  }catch(error){
    document.getElementById('loginError').textContent=error.message||'Không thể kết nối máy chủ đăng nhập.';
  }
}
async function logout(){
  try{
    if(!usesStaticData()&&!hasRemoteApi()){
      const response=await fetch('api.php',{method:'POST',body:new URLSearchParams({action:'logout'})});
      const result=await response.json();
      if(!response.ok||result.success===false)throw new Error(result.message||'Không thể đăng xuất.');
    }
    sessionStorage.removeItem('bhxApiToken');
    localStorage.removeItem('bhxCurrentUser');
    location.reload();
  }catch(error){toast(error.message,true)}
}

async function apiPost(action,data={}){
  const payload={action,...data};
  if(data.cart)payload.cart=JSON.stringify(data.cart);
  if(data.product_ids)payload.product_ids=JSON.stringify(data.product_ids);
  if(usesStaticData()){
    return staticApiFallback(action,data);
  }
  let response;
  try{
    const headers={'Content-Type':'application/x-www-form-urlencoded'};
    const token=hasRemoteApi()?sessionStorage.getItem('bhxApiToken'):'';
    if(token)headers.Authorization='Bearer '+token;
    response=await fetch(apiEndpoint(),{method:'POST',body:new URLSearchParams(payload),headers});
  }catch(error){
    throw new Error(hasRemoteApi()?'Không thể kết nối Node API/MySQL. Kiểm tra cấu hình URL và dịch vụ Railway.':'Không thể kết nối PHP/MySQL. Hãy kiểm tra WAMP và tải lại trang.');
  }
  let result;
  try{result=await response.json()}catch(error){
    if(response.status===404)throw new Error(hasRemoteApi()?'Không tìm thấy Node API tại URL đã cấu hình.':'Không tìm thấy API PHP. Hãy kiểm tra cấu hình WAMP.');
    throw new Error('Máy chủ trả dữ liệu không hợp lệ.');
  }
  if(!response.ok||result.success===false)throw new Error(result.message||'Không thể thực hiện thao tác.');
  return result;
}

async function uploadProductImage(productId,file){
  const form=new FormData();
  form.append('action','product_image');
  form.append('product_id',String(productId));
  form.append('image',file);
  let response;
  try{
    const headers={};
    const token=hasRemoteApi()?sessionStorage.getItem('bhxApiToken'):'';
    if(token)headers.Authorization='Bearer '+token;
    response=await fetch(apiEndpoint(),{method:'POST',body:form,headers});
  }catch(error){
    throw new Error(hasRemoteApi()?'Không thể tải ảnh lên Node API. Kiểm tra dịch vụ Railway.':'Chưa thể tải ảnh lên máy chủ. Vui lòng dùng localhost/WAMP.');
  }
  let result;
  try{result=await response.json()}catch{throw new Error('Máy chủ trả dữ liệu hình ảnh không hợp lệ.')}
  if(!response.ok||result.success===false)throw new Error(result.message||'Không thể tải hình ảnh.');
  return result;
}

function staticProductImage(id){
  if(window.STATIC_PRODUCT_IMAGES?.[id])return window.STATIC_PRODUCT_IMAGES[id];
  const paths={
    1:'images/8935000001001-20261219124441-07c82ae6.webp',
    2:'images/nuoc-tinh-khiet-aquafina-500ml.jpg',
    3:'images/hop-10-trung-ga-tuoi-tfood.jpg',
    4:'images/sua-tuoi-tiet-trung-it-duong-th-true-milk-bich-220ml.jpg',
    5:'images/Mì Hảo Hảo vị tôm chua cay gói 75g.webp',
    6:'images/dau-an-thuong-hang-neptune-light-chai-1-lit.webp',
    7:'images/6-lon-nuoc-ngot-coca-cola-320ml.webp',
    8:'images/banh-mi-nhan-sua-chua-horsh-goi-110g.webp',
    9:'images/rau-muong-hat-goi-300g.jpg'
  };
  return paths[id]||'';
}

const staticPermissionStorageKey='bhxRoleNavigationPermissions';
function readStaticRolePermissions(){
  const saved=localStorage.getItem(staticPermissionStorageKey);
  if(saved===null)return {
    1:[...defaultRolePermissions[1]],
    2:[...defaultRolePermissions[2]]
  };
  let parsed;
  try{parsed=JSON.parse(saved)}
  catch{throw new Error('Dữ liệu phân quyền trên trình duyệt bị lỗi.')}
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Error('Dữ liệu phân quyền trên trình duyệt bị lỗi.');
  const validIds=new Set(permissionFeatures.map(feature=>feature.id));
  return [1,2].reduce((permissions,roleId)=>{
    const functions=parsed[roleId]??defaultRolePermissions[roleId];
    if(!Array.isArray(functions)||functions.some(id=>!validIds.has(Number(id)))){
      throw new Error('Dữ liệu phân quyền trên trình duyệt bị lỗi.');
    }
    permissions[roleId]=[...new Set(functions.map(Number))];
    return permissions;
  },{});
}

async function staticApiFallback(action,data={}){
  if(action==='permissions'){
    const permissions=readStaticRolePermissions();
    const roleNames={1:'Nhân viên bán hàng',2:'Quản lý'};
    return {success:true,items:[1,2].flatMap(roleId=>{
      const rows=permissions[roleId].map(functionId=>({
        MaNhom:roleId,TenNhom:roleNames[roleId],MaChucNang:functionId,
        TenChucNang:permissionFeatures.find(feature=>feature.id===functionId)?.name||''
      }));
      return rows.length?rows:[{MaNhom:roleId,TenNhom:roleNames[roleId],MaChucNang:null,TenChucNang:null}];
    })};
  }
  if(action==='permission_save'){
    const roleId=Number(data.role);
    const rawFunctions=Array.isArray(data.functions)?data.functions:
      typeof data.functions==='string'?data.functions.split(','):[];
    const functionIds=rawFunctions.map(Number);
    const validIds=new Set(permissionFeatures.map(feature=>feature.id));
    if(![1,2].includes(roleId)||functionIds.some(id=>!Number.isSafeInteger(id)||!validIds.has(id))){
      throw new Error('Nhóm quyền hoặc chức năng không hợp lệ.');
    }
    if(roleId===2&&!functionIds.includes(5)){
      throw new Error('Nhóm Quản lý cần giữ quyền truy cập Nhân viên để quản lý phân quyền.');
    }
    const permissions=readStaticRolePermissions();
    permissions[roleId]=[...new Set(functionIds)];
    localStorage.setItem(staticPermissionStorageKey,JSON.stringify(permissions));
    return {success:true};
  }
  if(action==='products'){
    let savedStock={};
    let savedExpiry={};
    try{savedStock=JSON.parse(localStorage.getItem('bhxStaticStock')||'{}')}catch{savedStock={}}
    try{savedExpiry=JSON.parse(localStorage.getItem('bhxStaticExpiry')||'{}')}catch{savedExpiry={}}
    return {success:true,items:products.map(p=>({
      MaSP:p.id,TenSP:p.name,Barcode:p.barcode,FK_MaDanhMuc:Math.max(1,categories.indexOf(p.category)+1),TenDanhMuc:p.category,
      FK_MaTrangThaiSP:p.status==='Đang bán'?1:2,TenTrangThaiSP:p.status,GiaBan:String(p.price),
      DonViTinh:p.unit,HinhAnh:p.image||staticProductImage(p.id),SoLuongTon:Number(savedStock[p.id]??p.stock),MucTonToiThieu:p.min,HanSuDung:savedExpiry[p.id]||p.expiry||staticProductExpiries[p.id]||null
    }))};
  }
  if(action==='product_save'||action==='product_update'){
    const id=Number(data.id||0);
    const name=String(data.name||'').trim();
    const barcode=String(data.barcode||'').trim();
    const rawStatus=String(data.status||'Đang bán');
    const status=rawStatus==='1'?'Đang bán':rawStatus==='2'?'Ngừng bán':rawStatus;
    const expiry=String(data.expiry||'');
    if(!['Đang bán','Ngừng bán'].includes(status))throw new Error('Trạng thái sản phẩm không hợp lệ.');
    if(name&&name.length>200)throw new Error('Tên sản phẩm không được quá 200 ký tự.');
    if(barcode&&!/^\d{13}$/.test(barcode))throw new Error('Mã vạch phải đúng 13 chữ số.');
    if(expiry&&parseDateOnly(expiry)===null)throw new Error('Hạn sử dụng không hợp lệ.');
    if(id===0&&expiry&&expiry<=getLocalDateString())throw new Error('Hạn sử dụng phải sau ngày hiện tại.');
    if(action==='product_update'||id>0){
      const product=products.find(item=>item.id===id);
      if(!product)throw new Error('Không tìm thấy sản phẩm.');
      if(name)product.name=name;
      if(barcode)product.barcode=barcode;
      if(data.category!==undefined)product.category=categories[Math.max(0,Number(data.category)-1)]||product.category;
      if(data.price!==undefined)product.price=Number(data.price);
      if(data.unit!==undefined)product.unit=String(data.unit);
      if(data.min_stock!==undefined)product.min=Number(data.min_stock);
      if(data.expiry!==undefined)product.expiry=expiry;
      product.status=status;
    }else{
      const categoryName=categories[Math.max(0,Number(data.category)-1)]||categories[0];
      products.push({
        id:Math.max(0,...products.map(item=>item.id))+1,
        name,barcode,category:categoryName,price:Number(data.price||0),
        stock:Number(data.stock||0),min:Number(data.min_stock||0),
        unit:String(data.unit||''),status,image:'',expiry
      });
    }
    localStorage.setItem('bhxStaticProducts',JSON.stringify(products));
    return {success:true,id:id||Math.max(...products.map(item=>item.id))};
  }
  if(action==='categories'){
    return {success:true,items:categories.map((name,i)=>({MaDanhMuc:i+1,TenDanhMuc:name}))};
  }
  if(action==='category_save'){
    localStorage.setItem('bhxStaticCategories',JSON.stringify(categories));
    return {success:true};
  }
  if(action==='promotions'){
    return {success:true,items:promotions.map((p,i)=>({
      MaKM:Number(p[8]||i+1),TenKM:p[1],TenLoaiKM:p[2],PhanTramGiam:String(p[3]).replace('%',''),
      GiaTriDonToiThieu:Number(p[7]||0),NgayBD:p[11]||'2026-12-01',NgayKT:p[12]||'2026-12-31',
      SanPham:(p[9]||[]).map((id,index)=>({MaSP:id,TenSP:(p[10]||[])[index]||''}))
    }))};
  }
  if(action==='promotion_save'){
    const name=String(data.name||'').trim();
    const typeId=Number(data.type);
    const type=typeId===1?'Giảm theo hóa đơn':typeId===2?'Giảm theo sản phẩm':'';
    const percent=Number(data.percent);
    const minimum=Number(data.minimum||0);
    const from=String(data.from||'');
    const to=String(data.to||'');
    const productIds=[...new Set((Array.isArray(data.product_ids)?data.product_ids:[]).map(Number))];
    if(!name||name.length>100)throw new Error('Tên chương trình phải từ 1 đến 100 ký tự.');
    if(!type)throw new Error('Loại khuyến mãi không hợp lệ.');
    if(!Number.isFinite(percent)||percent<=0||percent>100)throw new Error('Phần trăm giảm phải lớn hơn 0 và không quá 100.');
    if(!Number.isSafeInteger(minimum)||minimum<0)throw new Error('Giá trị đơn tối thiểu không hợp lệ.');
    if(typeId===1&&minimum<=0)throw new Error('Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(from)||!/^\d{4}-\d{2}-\d{2}$/.test(to)||from>to)throw new Error('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    if(typeId===2&&!productIds.length)throw new Error('Vui lòng chọn ít nhất một sản phẩm áp dụng.');
    const validProductIds=new Set(products.map(product=>Number(product.id)));
    if(productIds.some(id=>!Number.isInteger(id)||!validProductIds.has(id)))throw new Error('Sản phẩm áp dụng không hợp lệ.');
    const id=Math.max(0,...promotions.map(p=>Number(p[8])||0))+1;
    const names=productIds.map(productId=>products.find(product=>Number(product.id)===productId)?.name||'');
    promotions.push([
      `KM${String(id).padStart(3,'0')}`,name,type,`${percent}%`,
      from.split('-').reverse().join('/'),to.split('-').reverse().join('/'),'Đang hiệu lực',
      minimum,id,productIds,names,from,to
    ]);
    localStorage.setItem('bhxStaticPromotions',JSON.stringify(promotions));
    return {success:true,id};
  }
  if(action==='promotion_update'){
    const id=Number(data.id);
    const typeId=Number(data.type);
    const type=typeId===1?'Giảm theo hóa đơn':typeId===2?'Giảm theo sản phẩm':'';
    const name=String(data.name||'').trim();
    const percent=Number(data.percent);
    const minimum=Number(data.minimum||0);
    const from=String(data.from||'');
    const to=String(data.to||'');
    const productIds=[...new Set((Array.isArray(data.product_ids)?data.product_ids:[]).map(Number))];
    const promotion=promotions.find(item=>Number(item[8])===id);
    if(!promotion)throw new Error('Không tìm thấy khuyến mãi cần sửa.');
    if(!name||name.length>100)throw new Error('Tên chương trình phải từ 1 đến 100 ký tự.');
    if(!type)throw new Error('Loại khuyến mãi không hợp lệ.');
    if(!Number.isFinite(percent)||percent<=0||percent>100)throw new Error('Phần trăm giảm phải lớn hơn 0 và không quá 100.');
    if(!Number.isSafeInteger(minimum)||minimum<0)throw new Error('Giá trị đơn tối thiểu không hợp lệ.');
    if(typeId===1&&minimum<=0)throw new Error('Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(from)||!/^\d{4}-\d{2}-\d{2}$/.test(to)||from>to)throw new Error('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    if(typeId===2&&!productIds.length)throw new Error('Vui lòng chọn ít nhất một sản phẩm áp dụng.');
    const validProductIds=new Set(products.map(product=>Number(product.id)));
    if(productIds.some(productId=>!Number.isInteger(productId)||!validProductIds.has(productId)))throw new Error('Sản phẩm áp dụng không hợp lệ.');
    const names=productIds.map(productId=>products.find(product=>Number(product.id)===productId)?.name||'');
    promotions[promotions.indexOf(promotion)]=[
      promotion[0],name,type,`${percent}%`,
      from.split('-').reverse().join('/'),to.split('-').reverse().join('/'),'Đang hiệu lực',
      minimum,id,productIds,names,from,to
    ];
    localStorage.setItem('bhxStaticPromotions',JSON.stringify(promotions));
    return {success:true,id};
  }
  if(action==='employees'){
    const baseItems=staticBaseEmployees.map((e,i)=>({
      MaNV:i+1,MaTK:i+1,TenNV:e[1],SDT:e[2],DiaChi:e[3]||'',TenNhom:e[4]||'',
      TenDangNhap:e[6]||(i===0?'quanly':i===1?'nhanvien':''),TenTrangThaiNV:e[5]||''
    }));
    const localItems=readStaticAccounts().map(account=>({
      MaNV:account.id,MaTK:account.id,TenNV:account.name,SDT:account.phone,DiaChi:account.address||'',
      TenNhom:account.role,TenDangNhap:account.username,TenTrangThaiNV:account.statusName
    }));
    return {success:true,items:[...baseItems,...localItems]};
  }
  if(action==='employee_save'){
    const name=String(data.name||'').trim();
    const phone=String(data.phone||'').trim();
    const username=String(data.username||'').trim();
    const password=String(data.password||'');
    const address=String(data.address||'').trim();
    const role=String(data.role||'');
    const status=Number(data.status);
    const statusNames=['Đang làm việc','Thử việc','Tạm nghỉ','Đã nghỉ việc'];
    if(name.length<2||name.length>100)throw new Error('Họ tên phải từ 2 đến 100 ký tự.');
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new Error('Số điện thoại di động Việt Nam không hợp lệ.');
    if(!/^[a-zA-Z0-9_]{4,50}$/.test(username))throw new Error('Tên đăng nhập phải từ 4 đến 50 ký tự, không dấu và không khoảng trắng.');
    if(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password))throw new Error('Mật khẩu phải từ 6 đến 50 ký tự và không chứa khoảng trắng.');
    if(!['Nhân viên bán hàng','Quản lý'].includes(role))throw new Error('Nhóm quyền không hợp lệ.');
    if(!Number.isInteger(status)||status<1||status>statusNames.length)throw new Error('Trạng thái nhân viên không hợp lệ.');
    if(address.length>200)throw new Error('Địa chỉ nhân viên không được quá 200 ký tự.');
    const accounts=readStaticAccounts();
    if(demoUsers[username]||accounts.some(account=>account.username===username))throw new Error('Tên đăng nhập đã tồn tại.');
    if(staticBaseEmployees.some(employee=>employee[2]===phone)||accounts.some(account=>account.phone===phone))throw new Error('Số điện thoại nhân viên đã tồn tại.');
    const id=Math.max(staticBaseEmployees.length,...accounts.map(account=>Number(account.id)||0))+1;
    const passwordCredential=await window.BHXStaticAuth.createPasswordCredential(password);
    accounts.push({id,name,phone,address,username,role,status,statusName:statusNames[status-1],passwordCredential});
    writeStaticAccounts(accounts);
    return {success:true,id};
  }
  if(action==='employee_update'){
    const id=Number(data.id);
    const status=Number(data.status);
    const username=String(data.username||'').trim();
    const password=String(data.password||'');
    const statusNames=['Đang làm việc','Thử việc','Tạm nghỉ','Đã nghỉ việc'];
    if(!Number.isInteger(id)||id<1)throw new Error('Mã nhân viên không hợp lệ.');
    if(!Number.isInteger(status)||status<1||status>statusNames.length)throw new Error('Trạng thái nhân viên không hợp lệ.');
    if(!/^[a-zA-Z0-9_]{4,50}$/.test(username))throw new Error('Tên đăng nhập phải từ 4 đến 50 ký tự, không dấu và không khoảng trắng.');
    if(password&&(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password)))throw new Error('Mật khẩu phải từ 6 đến 50 ký tự và không chứa khoảng trắng.');
    const accountList=readStaticAccounts();
    const account=accountList.find(item=>Number(item.id)===id);
    const employee=staticBaseEmployees[id-1];
    if(!account&&!employee)throw new Error('Không tìm thấy nhân viên.');
    const duplicateStaticUsername=staticBaseEmployees.some((item,index)=>
      index+1!==id&&(item[6]||(index===0?'quanly':index===1?'nhanvien':''))===username
    );
    if(accountList.some(item=>Number(item.id)!==id&&item.username===username)||
      duplicateStaticUsername||(demoUsers[username]&&Number(demoUsers[username].id)!==id)){
      throw new Error('Tên đăng nhập đã tồn tại.');
    }
    if(account){
      account.name=String(data.name||account.name).trim();
      account.phone=String(data.phone||account.phone).trim();
      account.address=String(data.address||account.address||'').trim();
      account.username=username;
      account.status=status;
      account.statusName=statusNames[status-1];
      if(password)account.passwordCredential=await window.BHXStaticAuth.createPasswordCredential(password);
      writeStaticAccounts(accountList);
    }else{
      employee[1]=String(data.name||employee[1]).trim();
      employee[2]=String(data.phone||employee[2]).trim();
      employee[3]=String(data.address||employee[3]||'').trim();
      employee[5]=statusNames[status-1];
      employee[6]=username;
      const credentialPassword=password||'Bhx@123';
      const passwordCredential=await window.BHXStaticAuth.createPasswordCredential(credentialPassword);
      accountList.push({
        id,name:employee[1],phone:employee[2],address:employee[3],username,
        role:employee[4],status,statusName:statusNames[status-1],passwordCredential
      });
      writeStaticAccounts(accountList);
      const saved=JSON.parse(localStorage.getItem('bhxStaticEmployees')||'{}');
      saved[String(id)]=employee;
      localStorage.setItem('bhxStaticEmployees',JSON.stringify(saved));
    }
    return {success:true};
  }
  if(action==='receipt'){
    const productId=Number(data.product_id);
    const quantity=Number(data.quantity);
    const product=products.find(item=>item.id===productId);
    if(!Number.isInteger(quantity)||quantity<=0||quantity>99999)throw new Error('Số lượng nhập phải là số nguyên dương không quá 99.999.');
    if(!product||product.status!=='Đang bán')throw new Error('Sản phẩm không tồn tại hoặc đang ngừng bán.');
    const expiry=String(data.expiry||'');
    if(expiry&&parseDateOnly(expiry)===null)throw new Error('Hạn sử dụng không hợp lệ.');
    if(expiry&&expiry<=getLocalDateString())throw new Error('Hạn sử dụng phải sau ngày hiện tại.');
    let stockMap={};
    try{stockMap=JSON.parse(localStorage.getItem('bhxStaticStock')||'{}')}catch{}
    const nextStock=Number(stockMap[productId]??product.stock)+quantity;
    if(!Number.isSafeInteger(nextStock))throw new Error('Số lượng tồn kho vượt giới hạn.');
    stockMap[productId]=nextStock;
    localStorage.setItem('bhxStaticStock',JSON.stringify(stockMap));
    product.stock=nextStock;
    if(expiry){
      let expiryMap={};
      try{expiryMap=JSON.parse(localStorage.getItem('bhxStaticExpiry')||'{}')}catch{}
      expiryMap[productId]=expiry;
      localStorage.setItem('bhxStaticExpiry',JSON.stringify(expiryMap));
      product.expiry=expiry;
    }
    return {success:true,message:'Đã lưu phiếu nhập hàng.',stock:nextStock};
  }
  if(action==='customer_search'){
    const phone=data.phone||'';
    const customers=staticCustomers.filter(c=>c.SDT===phone);
    return {success:true,found:customers.length>0,customer:customers.length===1?customers[0]:null,customers};
  }
  if(action==='customers'){
    return {success:true,items:staticCustomers};
  }
  if(action==='customer_save'){
    const phone=data.phone||'';
    if(!/^0[35789][0-9]{8}$/.test(phone))throw new Error('Số điện thoại di động Việt Nam không hợp lệ.');
    if(staticCustomers.some(c=>c.SDT===phone))throw new Error('Số điện thoại khách hàng đã tồn tại.');
    const customer={MaKH:staticCustomers.length+1,TenKH:data.name,SDT:phone,DiemTichLuy:0,TenHang:'Chưa có hạng'};
    staticCustomers.push(customer);
    localStorage.setItem('bhxStaticCustomers',JSON.stringify(staticCustomers));
    return {success:true,id:customer.MaKH};
  }
  if(action==='checkout'){
    let cartItems=[];
    try{cartItems=typeof data.cart==='string'?JSON.parse(data.cart):Array.isArray(data.cart)?data.cart:[];}catch{cartItems=[]}
    if(!cartItems.length)return {success:false,message:'Hóa đơn không thể thanh toán khi giỏ hàng trống.'};
    const invoiceDate=getLocalDateString();
    for(const line of cartItems){
      const p=products.find(item=>item.id===Number(line.id));
      if(!p)throw new Error('Sản phẩm không tồn tại.');
      if(p.status==='Ngừng bán')throw new Error('Sản phẩm đang ngừng bán.');
      if(p.expiry&&p.expiry<invoiceDate)throw new Error('Sản phẩm đã quá hạn sử dụng.');
      if(Number(line.qty||0)>p.stock)throw new Error('Số lượng mua vượt tồn kho.');
    }
    const totals=cartTotals(cartItems,promotions.map(normalizePromotion),invoiceDate);
    cartItems.forEach(line=>{
      const p=products.find(item=>item.id===Number(line.id));
      p.stock=Math.max(0,p.stock-Number(line.qty||0));
    });
    const stockMap={};
    products.forEach(p=>stockMap[p.id]=p.stock);
    localStorage.setItem('bhxStaticStock',JSON.stringify(stockMap));
    const invoiceDiscount=totals.invoiceDiscount;
    const total=totals.total;
    const points=Math.floor(total/100);
    const invoiceId=1000+(Number(localStorage.getItem('bhxStaticInvoiceCount')||0))+1;
    localStorage.setItem('bhxStaticInvoiceCount',String(Number(localStorage.getItem('bhxStaticInvoiceCount')||0)+1));
    const customerId=Number(data.customer_id||0);
    const customer=staticCustomers.find(c=>c.MaKH===customerId);
    if(customer)customer.DiemTichLuy+=points;
    localStorage.setItem('bhxStaticCustomers',JSON.stringify(staticCustomers));
    const paymentName=data.payment==1?'Tiền mặt':data.payment==2?'Ví điện tử':'Thẻ ngân hàng';
    const localInvoices=JSON.parse(localStorage.getItem('bhxStaticInvoices')||'[]');
    const details=cartItems.map((line,index)=>{
      const product=products.find(p=>p.id===Number(line.id));
      const qty=Number(line.qty||0);
      const price=Number(product?.price||0);
      const discount=totals.lineDiscounts[index]||0;
      return {TenSP:product?.name||'Sản phẩm',SoLuong:qty,DonGia:price,TienHang:price*qty,TienGiam:discount,ThanhTien:price*qty-discount,TenKM:totals.linePromotions[index]?.name||''};
    });
    localInvoices.unshift({SoHD:invoiceId,NgayLap:`${invoiceDate} ${new Date().toTimeString().slice(0,8)}`,TenKH:customer?.TenKH||'Khách vãng lai',SDT:customer?.SDT||'',TenNV:'Trần Thu Hằng',TenPhuongThuc:paymentName,TenTrangThaiHD:'Đã thanh toán',TongTienHang:totals.subtotal-totals.productDiscount,TienGiamHoaDon:invoiceDiscount,TenKMGiamHoaDon:totals.invoicePromotion?.name||'',TongThanhToan:total,DiemTichLuy:points,ChiTiet:details});
    localStorage.setItem('bhxStaticInvoices',JSON.stringify(localInvoices));
    return {success:true,invoice_id:invoiceId,total,points};
  }
  if(action==='invoices'){
    const staticData=window.STATIC_DEMO_DATA;
    const localInvoices=JSON.parse(localStorage.getItem('bhxStaticInvoices')||'[]');
    if(staticData){
      const allSnapshotInvoices=Object.values(staticData.invoices||{}).flat();
      const invoicesById=new Map();
      [...allSnapshotInvoices,...localInvoices].forEach(invoice=>{
        invoicesById.set(String(invoice.SoHD),invoice);
      });
      const items=[...invoicesById.values()].sort((a,b)=>new Date(b.NgayLap)-new Date(a.NgayLap));
      return {success:true,items};
    }
    return {success:true,items:localInvoices};
  }
  if(action==='report'){
    const staticData=window.STATIC_DEMO_DATA;
    if(staticData){
      const from=data.from||staticData.days[0];
      const to=data.to||staticData.days[staticData.days.length-1];
      const paymentMap={};
      const daily=[];
      let invoiceCount=0,revenue=0;
      staticData.days.filter(day=>day>=from&&day<=to).forEach(day=>{
        const report=staticData.reports[day];
        daily.push({date:day,invoiceCount:Number(report.summary.invoiceCount||0),revenue:Number(report.summary.revenue||0)});
        invoiceCount+=Number(report.summary.invoiceCount||0);
        revenue+=Number(report.summary.revenue||0);
        (report.payments||[]).forEach(payment=>{
          const id=Number(payment.MaPhuongThuc);
          if(!paymentMap[id])paymentMap[id]={MaPhuongThuc:id,TenPhuongThuc:payment.TenPhuongThuc,invoiceCount:0,revenue:0};
          paymentMap[id].invoiceCount+=Number(payment.invoiceCount||0);
          paymentMap[id].revenue+=Number(payment.revenue||0);
        });
      });
      return {success:true,summary:{invoiceCount,revenue},payments:Object.values(paymentMap),daily};
    }
    return {success:true,summary:{invoiceCount:0,revenue:0},payments:[],daily:[]};
  }
  if(action==='shift'){
    const employee=Number(data.employee||0);
    const staticData=window.STATIC_DEMO_DATA;
    const items=staticData?(staticData.shifts[data.date]||[]).filter(row=>employee===0||Number(row.MaNV)===employee):[];
    return {success:true,items};
  }
  return {success:true};
}

async function loadDatabaseData(){
  try{
    const savedStaticProducts=JSON.parse(localStorage.getItem('bhxStaticProducts')||'null');
    if(Array.isArray(savedStaticProducts)&&savedStaticProducts.length)products=savedStaticProducts.map(p=>({...p}));
    const currentUser=JSON.parse(localStorage.getItem('bhxCurrentUser')||'{}');
    const isSalesStaff=currentUser.role==='Nhân viên bán hàng';
    const [productResult,categoryResult,promotionResult,employeeResult]=await Promise.all([
      apiPost('products'),
      isSalesStaff?Promise.resolve({success:true,items:[]}):apiPost('categories'),
      apiPost('promotions'),
      isSalesStaff?Promise.resolve({success:true,items:[]}):apiPost('employees')
    ]);
    if(productResult.items){
      products=productResult.items.map(p=>({
        id:Number(p.MaSP),barcode:p.Barcode,name:p.TenSP,categoryId:Number(p.FK_MaDanhMuc),category:p.TenDanhMuc,
        price:Number(p.GiaBan),stock:Number(p.SoLuongTon),min:Number(p.MucTonToiThieu),
        unit:p.DonViTinh,status:p.TenTrangThaiSP,image:p.HinhAnh||'',expiry:p.HanSuDung||'',NgayCapNhatTon:p.NgayCapNhatTon||''
      }));
    }
    if(categoryResult.items){
      categoryRows=categoryResult.items.map(c=>({id:Number(c.MaDanhMuc),name:c.TenDanhMuc}));
      categories=categoryRows.map(c=>c.name);
    }
    if(promotionResult.items){
      promotions=promotionResult.items.map(k=>[
        'KM'+String(k.MaKM).padStart(3,'0'),k.TenKM,k.TenLoaiKM,String(k.PhanTramGiam)+'%',
        k.NgayBD.split('-').reverse().join('/'),k.NgayKT.split('-').reverse().join('/'),'Đang hiệu lực',
        Number(k.GiaTriDonToiThieu||0),Number(k.MaKM),
          (k.SanPham||[]).map(p=>Number(p.MaSP)),
          (k.SanPham||[]).map(p=>p.TenSP),
        k.NgayBD,k.NgayKT
      ]);
    }
    if(employeeResult.items){
      const unique=new Map();
      employeeResult.items.forEach(nv=>unique.set(nv.MaNV,nv));
      employees=[...unique.values()].map(nv=>[
        'NV'+String(nv.MaNV).padStart(3,'0'),nv.TenNV,nv.SDT,nv.DiaChi||'',
        nv.TenNhom||'Nhân viên bán hàng',nv.TenTrangThaiNV,nv.TenDangNhap||''
      ]);
    }
    if(currentPage==='pos')renderPos();
  }catch(error){toast(error.message,true)}
}
function renderNav(user){
  const nav=document.getElementById('mainNav');
  const visibleItems=getVisibleNavItems(user);
  nav.innerHTML=visibleItems.map(([key,label,icon])=>`<button class="nav-item" data-page="${key}">${icons[icon]}<span>${label}</span></button>`).join('');
  nav.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.page)));
}
function navigate(page){
  const currentUser=JSON.parse(localStorage.getItem('bhxCurrentUser')||'{}');
  const visibleItems=getVisibleNavItems(currentUser);
  if(!visibleItems.some(([key])=>key===page)){
    if(!visibleItems.length){
      currentPage='';
      document.getElementById('pageBreadcrumb').textContent='Bách Hóa Xanh';
      document.getElementById('pageTitle').textContent='Không có chức năng được cấp quyền';
      document.getElementById('pageContent').innerHTML='<div class="empty-state">Tài khoản chưa được cấp quyền truy cập chức năng nào.</div>';
      return;
    }
    page=visibleItems[0][0];
  }
  currentPage=page;
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  const item=navItems.find(x=>x[0]===page);
  document.getElementById('pageBreadcrumb').textContent='Bách Hóa Xanh / '+item[1];
  document.getElementById('pageTitle').textContent=item[1];
  if(page==='pos') renderPos();
  if(page==='products') renderProducts();
  if(page==='categories') renderCategories();
  if(page==='promotions') renderPromotions();
  if(page==='employees') renderEmployees();
  if(page==='customers') renderCustomers();
  if(page==='invoices') renderInvoices();
  if(page==='reports') renderReports();
}
function renderPos(){
  document.getElementById('pageContent').innerHTML=`
    <div class="pos-layout">
      <section class="panel">
        <div class="panel-header"><h2>Danh sách sản phẩm</h2><div class="search-box">${icons.products}<input id="productSearch" placeholder="Tìm theo tên hoặc mã vạch"></div></div>
        <div class="product-grid" id="productGrid"></div>
      </section>
      <section class="panel cart-panel">
        <div class="panel-header"><h2>Hóa đơn mới</h2><span class="tag green">Đang lập</span></div>
        <div class="pos-customer-search" style="margin:12px 14px 0;position:relative">
          <input id="posCustomerPhone" maxlength="10" inputmode="numeric" autocomplete="off" placeholder="Nhập số điện thoại khách hàng" style="width:100%;height:42px;border:1px solid #ccd8d0;border-radius:8px;padding:0 12px">
          <div id="posCustomerSuggestions" style="display:none;position:absolute;left:0;right:0;top:46px;background:#fff;border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 20px rgba(0,0,0,.12);z-index:20;max-height:220px;overflow:auto"></div>
        </div>
        <div id="posSelectedCustomer" style="margin:8px 14px 0;padding:10px;border:1px solid var(--line);border-radius:8px;color:var(--muted)">Chưa chọn khách hàng</div>
        <div class="cart-items" id="cartItems"></div>
        <div class="cart-summary" id="cartSummary"></div>
      </section>
    </div>`;
  document.getElementById('productSearch').addEventListener('input',e=>drawProducts(e.target.value));
  const selectedId=Number(localStorage.getItem('bhxSelectedCustomerId')||0);
  const customer=staticCustomers.find(c=>c.MaKH===selectedId);
  document.getElementById('posSelectedCustomer').textContent=customer?`${customer.TenKH} - ${customer.SDT} - ${customer.DiemTichLuy} điểm`: 'Chưa chọn khách hàng';
  document.querySelector('.cart-panel').dataset.customerId=selectedId||0;
  const phoneInput=document.getElementById('posCustomerPhone');
  const suggestions=document.getElementById('posCustomerSuggestions');
  if(customer)phoneInput.value=customer.SDT;
  phoneInput.addEventListener('input',()=>{
    const phone=phoneInput.value.trim();
    const matches=staticCustomers.filter(c=>c.SDT.includes(phone)||c.TenKH.toLowerCase().includes(phone.toLowerCase())).slice(0,8);
    if(!phone||phone.length<2){suggestions.style.display='none';return}
    if(matches.length){
      suggestions.innerHTML=matches.map(c=>`<button type="button" data-customer-id="${c.MaKH}" style="display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #edf1ee;background:#fff;padding:10px 12px">${esc(c.TenKH)} - ${esc(c.SDT)} - ${c.DiemTichLuy} điểm</button>`).join('');
      suggestions.style.display='block';
      suggestions.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        const id=Number(button.dataset.customerId);
        const selected=staticCustomers.find(c=>c.MaKH===id);
        if(!selected)return;
        phoneInput.value=selected.SDT;
        document.querySelector('.cart-panel').dataset.customerId=id;
        localStorage.setItem('bhxSelectedCustomerId',String(id));
        document.getElementById('posSelectedCustomer').textContent=`${selected.TenKH} - ${selected.SDT} - ${selected.DiemTichLuy} điểm`;
        suggestions.style.display='none';
      });
    }else{
      suggestions.innerHTML=`<button type="button" id="createCustomerFromPos" style="display:block;width:100%;text-align:left;border:0;background:#fff;padding:10px 12px;color:#b33">Không tìm thấy khách hàng. Tạo hồ sơ mới.</button>`;
      suggestions.style.display='block';
      document.getElementById('createCustomerFromPos').onclick=()=>{
        navigate('customers');
        setTimeout(()=>{
          const add=document.getElementById('addCustomerButton');
          if(add)add.click();
          setTimeout(()=>{
            const input=document.getElementById('newCustomerPhone');
            if(input)input.value=phone;
          },0);
        },0);
      };
    }
  });
  drawProducts();drawCart();
}
function drawProducts(q=''){
  const term=q.trim().toLowerCase();
  const list=products.filter(p=>p.name.toLowerCase().includes(term)||p.barcode.includes(term));
  document.getElementById('productGrid').innerHTML=list.length?list.map(p=>`
   <article class="product-card ${p.stock<=0||p.status==='Ngừng bán'?'out':''} ${p.status==='Ngừng bán'?'disabled-product':''}" data-id="${p.id}" aria-disabled="${p.status==='Ngừng bán'||p.stock<=0?'true':'false'}">
      ${getProductImage(p)?`<img class="product-image" src="${getProductImage(p)}" alt="${esc(p.name)}" loading="lazy">`:`<div class="product-icon">${esc(p.name.charAt(0))}</div>`}<h3>${esc(p.name)}</h3>
      <div class="price">${formatMoney(p.price)}</div>
     <div class="stock">${p.status==='Ngừng bán'?'Ngừng bán':p.stock>0?'Tồn: '+p.stock+' '+p.unit:'Hết hàng'} ${p.status==='Đang bán'&&p.stock<=p.min&&p.stock>0?'· Sắp hết':''}</div>
    </article>`).join(''):`<div class="empty-state">Không tìm thấy sản phẩm</div>`;
 document.querySelectorAll('.product-card').forEach(el=>{
   if(el.getAttribute('aria-disabled')==='true')return;
   el.addEventListener('click',()=>addToCart(Number(el.dataset.id)));
 });
}
function addToCart(id){
  const p=products.find(x=>x.id===id);
 if(!p||p.status==='Ngừng bán'||p.stock<=0){toast(p?.status==='Ngừng bán'?'Sản phẩm đang ngừng bán.':'Sản phẩm không đủ điều kiện để bán.',true);return}
  const line=cart.find(x=>x.id===id);
  if(line){if(line.qty>=p.stock){toast('Số lượng mua không được vượt tồn kho.',true);return}line.qty++}else cart.push({...p,qty:1});
  drawCart();
}
function normalizePromotion(p){
  if(!p)return null;
  if(!Array.isArray(p)){
    const productsForPromotion=p.SanPham||[];
    return {
      id:Number(p.MaKM||0),code:p.code||'',name:p.TenKM||'',type:p.TenLoaiKM||'',
      percent:Number(p.PhanTramGiam||0),minimum:Number(p.GiaTriDonToiThieu||0),
      productIds:productsForPromotion.map(product=>Number(product.MaSP)),
      productNames:productsForPromotion.map(product=>product.TenSP),
      from:String(p.NgayBD||'').slice(0,10),to:String(p.NgayKT||'').slice(0,10),
      fromDisplay:p.NgayBD||'',toDisplay:p.NgayKT||''
    };
  }
  return {
    id:Number(p[8]||0),code:p[0],name:p[1],type:p[2],
    percent:Number(String(p[3]).replace('%','')),minimum:Number(p[7]||0),
    productIds:Array.isArray(p[9])?p[9].map(Number):[],
    productNames:Array.isArray(p[10])?p[10]:[],
    from:p[11]||'',to:p[12]||'',fromDisplay:p[4]||'',toDisplay:p[5]||''
  };
}
function getLocalDateString(date=new Date()){
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
const EXPIRY_WARNING_DAYS=7;
function parseDateOnly(value){
  const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value||''));
  if(!match)return null;
  const year=Number(match[1]),month=Number(match[2]),day=Number(match[3]);
  const timestamp=Date.UTC(year,month-1,day);
  const date=new Date(timestamp);
  if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)return null;
  return timestamp;
}
function getExpiryWarning(expiry,today=getLocalDateString()){
  const expiryTimestamp=parseDateOnly(expiry),todayTimestamp=parseDateOnly(today);
  if(expiryTimestamp===null||todayTimestamp===null)return null;
  const days=Math.round((expiryTimestamp-todayTimestamp)/86400000);
  if(days<=0)return {label:'Đã hết hạn',className:'red',days};
  if(days<=EXPIRY_WARNING_DAYS)return {label:'Sắp hết hạn',className:'orange',days};
  return null;
}
function formatDateOnly(value){
  const date=String(value||'').slice(0,10);
  const parts=date.split('-');
  return parts.length===3?`${parts[2]}/${parts[1]}/${parts[0]}`:date;
}
function isPromotionActive(promo,date){
  return (!promo.from||date>=promo.from)&&(!promo.to||date<=promo.to);
}
function getProductPromotion(line,availablePromotions,date,productPromotionValues){
  return availablePromotions
    .filter(promo=>promo.type==='Giảm theo sản phẩm'&&isPromotionActive(promo,date)&&
      promo.productIds.includes(Number(line.id))&&
      Number(productPromotionValues.get(promo.id)||0)>=Number(promo.minimum||0))
    .sort((a,b)=>b.percent-a.percent||a.id-b.id)[0]||null;
}
function cartTotals(lines=cart,availablePromotions=promotions.map(normalizePromotion),date=getLocalDateString()){
  const subtotal=lines.reduce((sum,line)=>sum+Number(line.price)*Number(line.qty),0);
  const productPromotionValues=new Map();
  availablePromotions.filter(promo=>promo.type==='Giảm theo sản phẩm').forEach(promo=>{
    const selectedProducts=new Set(promo.productIds.map(Number));
    const eligibleValue=lines.reduce((sum,line)=>selectedProducts.has(Number(line.id))
      ?sum+Number(line.price)*Number(line.qty):sum,0);
    productPromotionValues.set(promo.id,eligibleValue);
  });
  const linePromotions=lines.map(line=>
    getProductPromotion(line,availablePromotions,date,productPromotionValues));
  const lineDiscounts=lines.map((line,index)=>{
    const promo=linePromotions[index];
    return promo?Math.floor(Number(line.price)*Number(line.qty)*promo.percent/100):0;
  });
  const productDiscount=lineDiscounts.reduce((sum,amount)=>sum+amount,0);
  const discountedSubtotal=subtotal-productDiscount;
  const invoicePromotion=availablePromotions
    .filter(promo=>promo.type==='Giảm theo hóa đơn'&&isPromotionActive(promo,date)&&
      discountedSubtotal>=Number(promo.minimum||0))
    .sort((a,b)=>b.percent-a.percent||a.id-b.id)[0]||null;
  const invoiceDiscount=invoicePromotion
    ?Math.floor(discountedSubtotal*invoicePromotion.percent/100):0;
  return {
    subtotal,productDiscount,discountedSubtotal,invoiceDiscount,lineDiscounts,linePromotions,
    invoicePromotion,total:discountedSubtotal-invoiceDiscount
  };
}
function drawCart(){
  const items=document.getElementById('cartItems');
  if(!cart.length){items.innerHTML=`<div class="cart-empty"><div><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l2 13h13l2-9H6"/></svg><p>Chưa có sản phẩm</p></div></div>`}
  const totals=cartTotals();
  const productPromotionGroups=new Map();
  totals.linePromotions.forEach((promo,index)=>{
    if(!promo)return;
    let group=productPromotionGroups.get(promo.id);
    if(!group){
      group={promotion:promo,discount:0,products:new Set()};
      productPromotionGroups.set(promo.id,group);
    }
    group.discount+=totals.lineDiscounts[index];
    group.products.add(cart[index].name);
  });
  const productPromotionRows=[...productPromotionGroups.values()].map(group=>`
    <div class="cart-auto-promotion">
      <div><strong>KM ${esc(group.promotion.name)} · giảm ${group.promotion.percent}%</strong><small>${esc([...group.products].join(', '))}</small></div>
      <strong>-${formatMoney(group.discount)}</strong>
    </div>`).join('');
  if(cart.length)items.innerHTML=cart.map((p,index)=>`
    <div class="cart-line"><div><strong>${esc(p.name)}</strong><small>${formatMoney(p.price)} / ${p.unit}</small>
      <div class="qty-control"><button onclick="changeQty(${p.id},-1)">−</button><span>${p.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div>
      <div class="line-total"><strong>${formatMoney(p.price*p.qty-totals.lineDiscounts[index])}</strong><br><button class="icon-button" onclick="removeLine(${p.id})" title="Xóa">×</button></div>
    </div>`).join('');
  document.getElementById('cartSummary').innerHTML=`
    <div class="promotion-manager" style="border:1px solid var(--line);border-radius:8px;padding:10px;margin-bottom:10px">
      <strong>Khuyến mãi tự động</strong>
      <div class="cart-auto-promotion-list">
        ${productPromotionRows||'<div class="cart-auto-promotion-muted">Chưa có khuyến mãi theo sản phẩm được áp dụng.</div>'}
        ${totals.invoicePromotion
          ?`<div class="cart-auto-promotion cart-auto-promotion-invoice"><strong>KM ${esc(totals.invoicePromotion.name)} · giảm ${totals.invoicePromotion.percent}%</strong><strong>-${formatMoney(totals.invoiceDiscount)}</strong></div>`
          :'<div class="cart-auto-promotion-muted">Chưa đủ điều kiện áp dụng khuyến mãi theo hóa đơn.</div>'}
      </div>
    </div>
    <div class="summary-row"><span>Tổng tiền hàng</span><strong>${formatMoney(totals.subtotal)}</strong></div>
    ${totals.productDiscount?`<div class="summary-row"><span>Giảm theo sản phẩm</span><strong>${formatMoney(totals.productDiscount)}</strong></div>`:''}
    ${totals.invoicePromotion?`<div class="summary-row"><span>Giảm hóa đơn (${totals.invoicePromotion.percent}%)</span><strong>${formatMoney(totals.invoiceDiscount)}</strong></div>`:''}
    <div class="summary-row total"><span>Tổng thanh toán</span><strong>${formatMoney(totals.total)}</strong></div>
    <div class="payment-row">${['Tiền mặt','Ví điện tử','Thẻ ngân hàng'].map(p=>`<button class="payment-option ${p===currentPayment?'active':''}" data-payment="${p}">${p}</button>`).join('')}</div>
    <div class="cart-actions"><button class="secondary-button" id="cancelCart">Hủy</button><button class="primary-button" id="checkout">Thanh toán</button></div>`;
  document.querySelectorAll('.payment-option').forEach(b=>b.onclick=()=>{currentPayment=b.dataset.payment;drawCart()});
  document.getElementById('cancelCart').onclick=cancelCart;
  document.getElementById('checkout').onclick=checkout;
}
function changeQty(id,d){const p=cart.find(x=>x.id===id);if(!p)return;const stock=products.find(x=>x.id===id).stock;p.qty+=d;if(p.qty<=0)cart=cart.filter(x=>x.id!==id);else if(p.qty>stock){p.qty=stock;toast('Số lượng mua không được vượt tồn kho.',true)}drawCart()}
function removeLine(id){cart=cart.filter(x=>x.id!==id);drawCart()}
function cancelCart(){if(!cart.length)return;cart=[];drawCart();toast('Đơn nháp đã được hủy.')}
function openCustomerManager(){
  openModal('Quản lý khách hàng',`
    <div class="form-grid">
      <div class="field full"><label>Số điện thoại khách hàng</label><input id="managerCustomerPhone" maxlength="10" inputmode="numeric" placeholder="03, 05, 07, 08 hoặc 09"></div>
      <div class="field full" id="customerManagerResult" style="color:var(--muted)">Nhập số điện thoại để tìm khách hàng cũ.</div>
    </div>`,
    ()=>{
      const phone=document.getElementById('managerCustomerPhone').value.trim();
      if(!/^0[35789][0-9]{8}$/.test(phone)){toast('Số điện thoại di động Việt Nam không hợp lệ.',true);return false}
      apiPost('customer_search',{phone}).then(result=>{
        const matches=result.customers||((result.found&&result.customer)?[result.customer]:[]);
        if(matches.length){
          if(matches.length===1){
            const customer=matches[0];
            document.querySelector('.customer-row')?.remove();
            document.getElementById('selectedCustomerInfo').textContent=`${customer.TenKH} - ${customer.DiemTichLuy} điểm - ${customer.TenHang}`;
            document.querySelector('.cart-panel').dataset.customerId=customer.MaKH;
            toast('Đã chọn khách hàng cũ.');
            return;
          }
          openModal('Chọn khách hàng',`<div class="field"><label>Khách hàng tìm thấy</label><select id="customerSelect">${matches.map(c=>`<option value="${c.MaKH}">${esc(c.TenKH)} - ${esc(c.SDT)}</option>`).join('')}</select></div>`,
            ()=>{
              const customer=matches.find(c=>String(c.MaKH)===document.getElementById('customerSelect').value);
              if(customer){
                document.querySelector('.cart-panel').dataset.customerId=customer.MaKH;
                document.getElementById('selectedCustomerInfo').textContent=`${customer.TenKH} - ${customer.DiemTichLuy} điểm - ${customer.TenHang}`;
                toast('Đã chọn khách hàng cũ.');
              }
            });
        }else{
          openModal('Đăng ký khách hàng mới',`
            <div class="form-grid"><div class="field"><label>Họ tên khách hàng</label><input id="newCustomerName"></div><div class="field"><label>Số điện thoại</label><input value="${esc(phone)}" readonly></div></div>`,
            ()=>{
              const name=document.getElementById('newCustomerName').value.trim();
              if(name.length<2||name.length>100){toast('Họ tên khách hàng phải từ 2 đến 100 ký tự.',true);return false}
              apiPost('customer_save',{name,phone}).then(result=>{
                document.querySelector('.cart-panel').dataset.customerId=result.id;
                document.getElementById('selectedCustomerInfo').textContent=`${name} - 0 điểm - Chưa có hạng`;
                toast('Đã đăng ký khách hàng mới.');
              }).catch(error=>toast(error.message,true));
            });
        }
      }).catch(error=>toast(error.message,true));
    });
}

function renderCustomers(){
  document.getElementById('pageContent').innerHTML=`
    <div class="toolbar"><div class="search-box">${icons.customers}<input id="customerSearch" placeholder="Tìm tên hoặc số điện thoại"></div><button class="primary-button" id="addCustomerButton">Thêm khách hàng</button></div>
    <div class="table-wrap"><table><thead><tr><th>Mã KH</th><th>Họ tên</th><th>Số điện thoại</th><th>Điểm tích lũy</th><th>Hạng</th></tr></thead><tbody id="customerRows"></tbody></table></div>`;
  const draw=()=>{
    const tierRank={Vàng:3,Bạc:2,'Chưa có hạng':1};
    const sorted=[...staticCustomers].sort((a,b)=>(tierRank[b.TenHang]||0)-(tierRank[a.TenHang]||0)||Number(b.DiemTichLuy)-Number(a.DiemTichLuy)||a.TenKH.localeCompare(b.TenKH,'vi'));
    document.getElementById('customerRows').innerHTML=sorted.map(c=>`<tr><td>KH${String(c.MaKH).padStart(3,'0')}</td><td><strong>${esc(c.TenKH)}</strong></td><td>${esc(c.SDT)}</td><td>${c.DiemTichLuy}</td><td>${esc(c.TenHang)}</td></tr>`).join('');
  };
  draw();
  apiPost('customers',{}).then(result=>{
    if(Array.isArray(result.items)&&result.items.length){
      staticCustomers=result.items.map(c=>({MaKH:Number(c.MaKH),TenKH:c.TenKH,SDT:c.SDT,DiemTichLuy:Number(c.DiemTichLuy),TenHang:c.TenHang}));
      localStorage.setItem('bhxStaticCustomers',JSON.stringify(staticCustomers));
      draw();
    }
  }).catch(()=>{});
  document.getElementById('customerSearch').addEventListener('input',e=>{
    const term=e.target.value.trim().toLowerCase();
    document.querySelectorAll('#customerRows tr').forEach(row=>row.style.display=row.textContent.toLowerCase().includes(term)?'':'none');
  });
  document.getElementById('addCustomerButton').onclick=openStaticCustomerModal;
}
function openStaticCustomerModal(){
  openModal('Thêm khách hàng',`
    <div class="form-grid"><div class="field full"><label>Họ tên khách hàng</label><input id="newCustomerName"></div><div class="field full"><label>Số điện thoại</label><input id="newCustomerPhone" maxlength="10" inputmode="numeric"></div></div>`,
    ()=>{
      const name=document.getElementById('newCustomerName').value.trim();
      const phone=document.getElementById('newCustomerPhone').value.trim();
      if(name.length<2||name.length>100){toast('Họ tên khách hàng phải từ 2 đến 100 ký tự.',true);return false}
      if(!/^0[35789][0-9]{8}$/.test(phone)){toast('Số điện thoại di động Việt Nam không hợp lệ.',true);return false}
      if(staticCustomers.some(c=>c.SDT===phone)){toast('Số điện thoại khách hàng đã tồn tại.',true);return false}
      staticCustomers.push({MaKH:Math.max(0,...staticCustomers.map(c=>c.MaKH))+1,TenKH:name,SDT:phone,DiemTichLuy:0,TenHang:'Chưa có hạng'});
      localStorage.setItem('bhxStaticCustomers',JSON.stringify(staticCustomers));
      renderCustomers();
      toast('Đã thêm khách hàng.');
    });
}

function findCustomer(){
  const phone=document.getElementById('customerPhone').value.trim();
  if(!/^0[35789][0-9]{8}$/.test(phone)){toast('Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.',true);return}
  apiPost('customer_search',{phone}).then(result=>{
    const matches=result.customers||((result.found&&result.customer)?[result.customer]:[]);
    if(matches.length){
      if(matches.length===1){
        document.querySelector('.customer-row').dataset.customerId=matches[0].MaKH;
        toast(`Đã chọn: ${matches[0].TenKH} - ${matches[0].DiemTichLuy} điểm - ${matches[0].TenHang}`);
        return;
      }
      openModal('Chọn khách hàng',`
        <div class="field"><label>Khách hàng tìm thấy</label>
          <select id="customerSelect">${matches.map(c=>`<option value="${c.MaKH}">${esc(c.TenKH)} - ${esc(c.SDT)} - ${c.DiemTichLuy} điểm</option>`).join('')}</select>
        </div>`,
        ()=>{
          const customer=matches.find(c=>String(c.MaKH)===document.getElementById('customerSelect').value);
          if(customer){
            document.querySelector('.customer-row').dataset.customerId=customer.MaKH;
            toast(`Đã chọn: ${customer.TenKH} - ${customer.DiemTichLuy} điểm`);
          }
        });
    }else{
      openModal('Đăng ký khách hàng',`
        <div class="form-grid"><div class="field full"><label>Họ tên khách hàng</label><input id="newCustomerName" value=""></div><div class="field full"><label>Số điện thoại</label><input value="${esc(phone)}" readonly></div></div>`,
        ()=>{
          const name=document.getElementById('newCustomerName').value.trim();
          if(name.length<2||name.length>100){toast('Họ tên khách hàng phải từ 2 đến 100 ký tự.',true);return false}
          apiPost('customer_save',{name,phone}).then(result=>{
            document.querySelector('.customer-row').dataset.customerId=result.id;
            toast('Đã đăng ký khách hàng mới.');
          }).catch(error=>toast(error.message,true));
        });
    }
  }).catch(error=>toast(error.message,true));
}
function checkout(){
  if(!cart.length){toast('Hóa đơn không thể thanh toán khi giỏ hàng trống.',true);return}
  const totals=cartTotals();
  const earnedPoints=Math.floor(totals.total/100);
  openModal('Xác nhận thanh toán',`
    <div style="padding:12px">
      <p>Phương thức: <strong>${currentPayment}</strong></p>
      <div class="summary-row"><span>Tổng tiền hàng</span><strong>${formatMoney(totals.subtotal)}</strong></div>
      ${totals.productDiscount?`<div class="summary-row"><span>Giảm theo sản phẩm</span><strong>${formatMoney(totals.productDiscount)}</strong></div>`:''}
      ${totals.invoicePromotion?`<div class="summary-row"><span>Giảm hóa đơn (${totals.invoicePromotion.percent}%)</span><strong>${formatMoney(totals.invoiceDiscount)}</strong></div>`:''}
      <div class="summary-row total"><span>Tổng thanh toán</span><strong>${formatMoney(totals.total)}</strong></div>
      <p>Điểm tích lũy của hóa đơn: <strong>${earnedPoints} điểm</strong></p>
    </div>`,
    ()=>{
      const paymentId=currentPayment==='Tiền mặt'?1:currentPayment==='Ví điện tử'?2:3;
      const customerId=Number(document.querySelector('.cart-panel')?.dataset.customerId||0);
      apiPost('checkout',{payment:paymentId,customer_id:customerId,cart})
        .then(async result=>{
          cart=[];
          currentPayment='Tiền mặt';
          localStorage.removeItem('bhxSelectedCustomerId');
          const cartPanel=document.querySelector('.cart-panel');
          if(cartPanel)cartPanel.dataset.customerId='0';
          const customerPhone=document.getElementById('posCustomerPhone');
          if(customerPhone)customerPhone.value='';
          const selectedCustomer=document.getElementById('posSelectedCustomer');
          if(selectedCustomer)selectedCustomer.textContent='Chưa chọn khách hàng';
          const customerSuggestions=document.getElementById('posCustomerSuggestions');
          if(customerSuggestions){customerSuggestions.innerHTML='';customerSuggestions.style.display='none'}
          const productSearch=document.getElementById('productSearch');
          if(productSearch){productSearch.value='';drawProducts()}
          await loadDatabaseData();
          drawCart();
          toast(`Thanh toán thành công. Hóa đơn ${result.invoice_id} đã được lưu.`);
        }).catch(error=>toast(error.message,true));
    });
}

function openModal(title,body,onConfirm,confirmLabel='Xác nhận'){
  const backdrop=document.createElement('div');
  backdrop.className='modal-backdrop';
  backdrop.innerHTML=`<div class="modal"><div class="modal-header"><h2>${esc(title)}</h2><button class="icon-button modal-close" aria-label="Đóng">×</button></div><div class="modal-body">${body}</div><div class="modal-footer"><button class="secondary-button modal-close">Hủy</button><button class="primary-button modal-confirm">${esc(confirmLabel)}</button></div></div>`;
  document.body.appendChild(backdrop);
  backdrop.querySelectorAll('.modal-close').forEach(b=>b.onclick=()=>backdrop.remove());
  backdrop.querySelector('.modal-confirm').onclick=()=>{
    if(onConfirm){
      const result=onConfirm();
      if(result===false)return;
    }
    backdrop.remove();
  };
  backdrop.onclick=e=>{if(e.target===backdrop)backdrop.remove()};
}
function toast(message,error=false){
  const root=document.getElementById('toastRoot');
  const existing=[...root.querySelectorAll('.toast')].find(el=>el.dataset.message===message);
  if(existing){
    existing.classList.toggle('error',error);
    return;
  }
  const el=document.createElement('div');
  el.className='toast '+(error?'error':'');
  el.dataset.message=message;
  el.textContent=message;
  root.appendChild(el);
  setTimeout(()=>el.remove(),3500);
}

function tableToolbar(searchPlaceholder='Tìm kiếm'){
  return `<div class="toolbar"><div class="search-box">${icons.products}<input class="table-search" placeholder="${searchPlaceholder}"></div></div>`;
}
function setupTableSearch(){
  const input=document.querySelector('.toolbar .table-search');
  const table=document.querySelector('.table-wrap table');
  if(!input||!table)return;
  input.addEventListener('input',()=>{
    const term=input.value.trim().toLowerCase();
    table.querySelectorAll('tbody tr').forEach(row=>{
      row.style.display=row.textContent.toLowerCase().includes(term)?'':'none';
    });
  });
}
function renderProducts(){
  document.getElementById('pageContent').innerHTML=`
    ${tableToolbar('Tìm theo tên hoặc mã vạch')}
    <div class="table-wrap"><table class="product-table"><thead><tr><th>Mã vạch</th><th>Tên sản phẩm</th><th>Danh mục</th><th>Đơn giá</th><th>Tồn kho</th><th>Trạng thái</th><th>Hạn sử dụng</th><th></th></tr></thead><tbody>
    ${products.map(p=>{
      const expiry=p.expiry||p.HanSuDung||'';
      const warning=getExpiryWarning(expiry);
      return `<tr><td>${p.barcode}</td><td><strong>${esc(p.name)}</strong></td><td>${p.category}</td><td>${formatMoney(p.price)}</td><td>${p.stock<=p.min?`<span class="tag orange">Sắp hết · ${p.stock}</span>`:p.stock}</td><td><span class="tag ${p.status==='Đang bán'?'green':''}">${p.status}</span></td><td>${expiry?`${formatDateOnly(expiry)}${warning?` <span class="tag ${warning.className}">${warning.label}</span>`:''}`:'—'}</td><td><div class="table-actions"><button onclick="openProductModal(${p.id})">Sửa</button><button onclick="openReceiptModal(${p.id})">Nhập hàng</button></div></td></tr>`;
    }).join('')}
    </tbody></table></div>
    <button class="primary-button" style="margin-top:14px" onclick="openProductModal()">Thêm sản phẩm</button>`;
  setupTableSearch();
}
function openProductModal(id){
  const p=id?products.find(x=>x.id===id):{name:'',barcode:'',category:'Gạo & thực phẩm khô',price:0,unit:'',stock:0,min:0,expiry:'',status:'Đang bán'};
  openModal(id?'Sửa sản phẩm':'Thêm sản phẩm',`
    <div class="form-grid">
      <div class="field full"><label>Tên sản phẩm</label><input id="mpName" maxlength="200" value="${esc(p.name)}"></div>
      <div class="field"><label>Mã vạch EAN-13</label><input id="mpBarcode" maxlength="13" inputmode="numeric" value="${esc(p.barcode)}"></div>
      <div class="field"><label>Danh mục</label><select id="mpCategory">${categories.map(x=>`<option ${x===p.category?'selected':''}>${x}</option>`).join('')}</select></div>
      <div class="field"><label>Giá bán</label><input id="mpPrice" type="number" min="0" step="1" value="${p.price}"></div>
      <div class="field"><label>Đơn vị tính</label><input id="mpUnit" value="${esc(p.unit)}"></div>
      <div class="field"><label>Mức tồn tối thiểu</label><input id="mpMinStock" type="number" min="0" max="99999" step="1" value="${p.min||0}"></div>
      <div class="field"><label>Hạn sử dụng</label><input id="mpExpiry" type="date" value="${esc(p.expiry||p.HanSuDung||'')}"></div>
      <div class="field"><label>Ngày cập nhật tồn gần nhất</label><input type="text" value="${esc(p.NgayCapNhatTon||'Hệ thống tự cập nhật')}" readonly></div>
      <div class="field"><label>Trạng thái</label><select id="mpStatus"><option ${p.status==='Đang bán'?'selected':''}>Đang bán</option><option ${p.status==='Ngừng bán'?'selected':''}>Ngừng bán</option></select></div>
      <div class="field full">
        <label>Hình ảnh sản phẩm do người dùng tải lên</label>
        <input id="mpImage" type="file" accept="image/png,image/jpeg,image/webp">
        <div id="mpImagePreview" class="image-preview">${getProductImage(p)?`<img src="${getProductImage(p)}" alt="Ảnh sản phẩm">`:''}</div>
      </div>
    </div>`,
    ()=>{
      const name=document.getElementById('mpName').value.trim();
      const barcode=document.getElementById('mpBarcode').value;
      if(name.length<1||name.length>200){toast('Tên sản phẩm phải từ 1 đến 200 ký tự.',true);return false}
      if(!/^[0-9]{13}$/.test(barcode)){toast('Mã vạch phải đúng 13 chữ số.',true);return false}
      if(products.some(x=>x.id!==id&&x.barcode===barcode)){toast('Mã vạch đã tồn tại.',true);return false}
      const price=Number(document.getElementById('mpPrice').value);
      if(!Number.isFinite(price)||price<0){toast('Giá bán không được âm.',true);return false}
      const minStock=Number(document.getElementById('mpMinStock').value);
      const expiry=document.getElementById('mpExpiry').value;
      if(!Number.isInteger(minStock)||minStock<0||minStock>99999){toast('Mức tồn tối thiểu phải là số nguyên từ 0 đến 99.999.',true);return false}
      if(!id&&expiry&&expiry<=getLocalDateString()){toast('Hạn sử dụng phải sau ngày hiện tại.',true);return false}
      if(id){
        p.name=name;p.barcode=barcode;p.category=document.getElementById('mpCategory').value;p.price=price;
        p.unit=document.getElementById('mpUnit').value.trim();p.status=document.getElementById('mpStatus').value;p.min=minStock;p.expiry=expiry;
      }else{
        products.push({id:Math.max(...products.map(x=>x.id))+1,barcode,name,category:document.getElementById('mpCategory').value,price,stock:0,min:minStock,expiry,unit:document.getElementById('mpUnit').value.trim()||'cái',status:document.getElementById('mpStatus').value});
      }
      try{
        const persisted=JSON.parse(localStorage.getItem('bhxStaticProducts')||'null');
        const source=Array.isArray(persisted)?persisted:products;
        let list=source.map(p=>({...p}));
        if(id){
          const index=list.findIndex(p=>p.id===id||p.barcode===barcode);
          if(index>=0)list[index]={...list[index],barcode,name,category:document.getElementById('mpCategory').value,price,min:minStock,expiry,unit:document.getElementById('mpUnit').value.trim(),status:document.getElementById('mpStatus').value};
        }else{
          list.push({id:Math.max(0,...list.map(p=>p.id))+1,barcode,name,category:document.getElementById('mpCategory').value,price,stock:0,min:minStock,expiry,unit:document.getElementById('mpUnit').value.trim()||'cái',status:document.getElementById('mpStatus').value,image:'assets/images/default.svg'});
        }
        localStorage.setItem('bhxStaticProducts',JSON.stringify(list));
      }catch{}
      const categoryRow=categoryRows.find(c=>c.name===document.getElementById('mpCategory').value);
      apiPost('product_save',{
        id:id||0,name,barcode,category:categoryRow?.id||1,price,
        unit:document.getElementById('mpUnit').value.trim(),
        status:document.getElementById('mpStatus').value==='Đang bán'?1:2,
        min_stock:minStock,
        expiry,
        image:''
      }).then(async(result)=>{
        const savedId=id||Number(result.id||0);
        const imageInput=document.getElementById('mpImage');
        if(savedId&&imageInput?.files?.[0]){
          try{
            await uploadProductImage(savedId,imageInput.files[0]);
            toast(id?'Đã cập nhật sản phẩm và hình ảnh':'Đã thêm sản phẩm và hình ảnh');
          }catch(error){
            toast(error.message,true);
          }
        }else{
          toast(id?'Đã cập nhật sản phẩm':'Đã thêm sản phẩm');
        }
        await loadDatabaseData();
        if(currentPage==='products')renderProducts();
        if(currentPage==='pos')renderPos();
      }).catch(error=>toast(error.message,true));
    });
  const imageInput=document.getElementById('mpImage');
  imageInput.addEventListener('change',()=>{
    const file=imageInput.files[0];
    if(!file)return;
    if(!/^image\/(png|jpeg|webp)$/.test(file.type)){toast('Chỉ hỗ trợ ảnh PNG, JPG hoặc WebP.',true);return}
    const reader=new FileReader();
    reader.onload=()=>{document.getElementById('mpImagePreview').innerHTML=`<img src="${reader.result}" alt="Xem trước ảnh sản phẩm">`};
    reader.readAsDataURL(file);
  });
}
function openReceiptModal(id){
  const p=products.find(x=>x.id===id);
  if(!p)return;
  openModal('Nhập hàng - '+p.name,`
    <div class="form-grid">
      <div class="field"><label>Ngày nhập</label><input id="receiptDate" type="date" value="${getLocalDateString()}" readonly></div>
      <div class="field"><label>Số lượng nhận thêm</label><input id="receiptQty" type="number" min="1" max="99999" step="1" value="1"></div>
      <div class="field"><label>Hạn sử dụng</label><input id="receiptExpiry" type="date"></div>
      <div class="field full"><label>Ghi chú</label><textarea id="receiptNote" placeholder="Ví dụ: Xe hàng đầu mối A"></textarea></div>
    </div>`,
    ()=>{
      const qty=Number(document.getElementById('receiptQty').value);
      if(!Number.isInteger(qty)||qty<=0||qty>99999){toast('Số lượng nhập phải là số nguyên từ 1 đến 99.999.',true);return false}
      const expiry=document.getElementById('receiptExpiry').value;
      if(expiry){
        const today=document.getElementById('receiptDate').value;
        if(expiry<=today){toast('Hạn sử dụng phải sau ngày nhập hàng.',true);return false}
      }
      apiPost('receipt',{product_id:p.id,quantity:qty,expiry:expiry||'',note:document.getElementById('receiptNote').value.trim()})
        .then(async()=>{
          await loadDatabaseData();
          if(currentPage==='products')renderProducts();
          toast(`Đã nhập thêm ${qty} ${p.unit}.`);
        })
        .catch(error=>toast(error.message,true));
    });
}
function renderCategories(){
  document.getElementById('pageContent').innerHTML=`${tableToolbar('Tìm danh mục')}<div class="table-wrap"><table><thead><tr><th>Mã danh mục</th><th>Tên danh mục</th><th>Số sản phẩm</th><th></th></tr></thead><tbody>${categories.map((c,i)=>`<tr><td>DM${String(i+1).padStart(3,'0')}</td><td><strong>${c}</strong></td><td>${products.filter(p=>p.category===c).length}</td><td><div class="table-actions"><button onclick="openCategoryModal(${i})">Sửa</button></div></td></tr>`).join('')}</tbody></table></div><button class="primary-button" style="margin-top:14px" onclick="openCategoryModal()">Thêm danh mục</button>`;
  setupTableSearch();
}
function openCategoryModal(index){
  const value=typeof index==='number'?categories[index]:'';
  openModal(typeof index==='number'?'Sửa danh mục':'Thêm danh mục','<div class="field"><label>Tên danh mục</label><input id="categoryName" maxlength="100" value="'+esc(value)+'"></div>',()=>{
    const name=document.getElementById('categoryName').value.trim();
    if(!name){toast('Tên danh mục không được để trống.',true);return false}
    if(categories.some((x,i)=>i!==index&&x.toLowerCase()===name.toLowerCase())){toast('Tên danh mục đã tồn tại.',true);return false}
    if(typeof index==='number'){
      const oldName=categories[index];
      categories[index]=name;
      products.forEach(p=>{if(p.category===oldName)p.category=name});
    }else categories.push(name);
    const categoryId=typeof index==='number'?categoryRows[index]?.id||0:0;
    apiPost('category_save',{id:categoryId,name}).then(async()=>{await loadDatabaseData();renderCategories();toast('Đã lưu danh mục.')}).catch(error=>toast(error.message,true));
  });
}
function renderPromotions(){
  document.getElementById('pageContent').innerHTML=`<div class="toolbar"><div></div><button class="primary-button" onclick="openPromotionModal()">Thêm khuyến mãi</button></div><div class="table-wrap"><table><thead><tr><th>Mã KM</th><th>Tên chương trình</th><th>Loại</th><th>Giảm</th><th>Sản phẩm áp dụng</th><th>Giá trị tối thiểu</th><th>Ngày bắt đầu</th><th>Ngày kết thúc</th><th>Trạng thái</th><th></th></tr></thead><tbody>${promotions.map((r,index)=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${r[2]==='Giảm theo sản phẩm'?esc((r[10]||[]).join(', ')||'Chưa chọn sản phẩm'): '—'}</td><td>${Number(r[7]||0)>0?formatMoney(Number(r[7])):'Không yêu cầu'}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td><td><span class="tag green">${esc(r[6])}</span></td><td><div class="table-actions"><button onclick="openPromotionModal(${index})">Sửa</button></div></td></tr>`).join('')}</tbody></table></div>`;
}
function openPromotionModal(index){
  const existing=Number.isInteger(index)?promotions[index]:null;
  const promo=existing?normalizePromotion(existing):null;
  const now=new Date();
  const dateValue=date=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const today=dateValue(now);
  const monthEnd=new Date(now.getFullYear(),now.getMonth()+1,0);
  const selectedProducts=new Set(promo?.productIds||[]);
  openModal(existing?'Sửa khuyến mãi':'Thêm khuyến mãi',`
    <div class="form-grid">
      <div class="field full"><label>Tên chương trình</label><input id="promoName" maxlength="100" value="${esc(promo?.name||'')}"></div>
      <div class="field"><label>Loại khuyến mãi</label><select id="promoType"><option ${promo?.type==='Giảm theo sản phẩm'?'selected':''}>Giảm theo sản phẩm</option><option ${promo?.type==='Giảm theo hóa đơn'?'selected':''}>Giảm theo hóa đơn</option></select></div>
      <div class="field"><label>Phần trăm giảm</label><input id="promoPercent" type="number" min="0.01" max="100" step="0.01" value="${promo?.percent||5}"></div>
      <div class="field"><label>Ngày bắt đầu</label><input id="promoFrom" type="date" value="${esc(promo?.from||today)}"></div>
      <div class="field"><label>Ngày kết thúc</label><input id="promoTo" type="date" value="${esc(promo?.to||dateValue(monthEnd))}"></div>
      <div class="field full" id="promoMinimumField"><label id="promoMinimumLabel">Giá trị tối thiểu (đ)</label><input id="promoMinimum" type="number" min="0" step="1" required value="${promo?promo.minimum:0}"><small id="promoMinimumHelp"></small></div>
      <div class="field full" id="promoProductField"><label>Sản phẩm áp dụng</label><input id="promoProductSearch" type="search" placeholder="Tìm tên sản phẩm hoặc mã vạch"><div id="promoProducts" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:220px;overflow:auto;margin-top:6px;padding:10px;border:1px solid var(--line);border-radius:8px">${products.map(product=>`<label data-promo-product="${esc(`${product.name} ${product.barcode}`.toLowerCase())}" style="display:flex;align-items:flex-start;gap:8px;font-weight:500"><input type="checkbox" data-product-id="${product.id}" ${selectedProducts.has(Number(product.id))?'checked':''}><span>${esc(product.name)}<small style="display:block;color:var(--muted)">${esc(product.barcode)} · ${esc(product.category)}</small></span></label>`).join('')}</div><small>Chỉ các sản phẩm được chọn mới được giảm; sản phẩm khác cùng danh mục không tự động áp dụng.</small></div>
    </div>`,
    ()=>{
      const name=document.getElementById('promoName').value.trim();
      const percent=Number(document.getElementById('promoPercent').value);
      const from=document.getElementById('promoFrom').value;
      const to=document.getElementById('promoTo').value;
      if(!name){toast('Tên chương trình không được để trống.',true);return false}
      if(!Number.isFinite(percent)||percent<=0||percent>100){toast('Phần trăm giảm phải lớn hơn 0 và không quá 100.',true);return false}
      if(!from||!to||from>to){toast('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.',true);return false}
      const type=document.getElementById('promoType').value;
      const minimumInput=document.getElementById('promoMinimum');
      const minimum=Number(minimumInput.value);
      if(minimumInput.value.trim()===''){toast('Vui lòng nhập giá trị tối thiểu.',true);return false}
      if(!Number.isSafeInteger(minimum)||minimum<0){toast('Giá trị đơn tối thiểu phải là số nguyên không âm.',true);return false}
      if(type==='Giảm theo hóa đơn'&&minimum<=0){toast('Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.',true);return false}
      const productIds=type==='Giảm theo sản phẩm'
        ?[...document.querySelectorAll('#promoProducts input:checked')].map(input=>Number(input.dataset.productId))
        :[];
      if(type==='Giảm theo sản phẩm'&&!productIds.length){toast('Vui lòng chọn ít nhất một sản phẩm áp dụng.',true);return false}
      const payload={name,type:type==='Giảm theo hóa đơn'?1:2,percent,minimum,from,to,product_ids:productIds};
      const action=existing?'promotion_update':'promotion_save';
      if(existing)payload.id=Number(existing[8]);
      apiPost(action,payload)
        .then(async()=>{await loadDatabaseData();renderPromotions();toast('Đã lưu khuyến mãi.')})
        .catch(error=>toast(error.message,true));
    });
  const type=document.getElementById('promoType');
  const updatePromotionFields=()=>{
    const productPromotion=type.value==='Giảm theo sản phẩm';
    document.getElementById('promoProductField').style.display=productPromotion?'':'none';
    document.getElementById('promoMinimumLabel').textContent=productPromotion
      ?'Tổng giá trị sản phẩm áp dụng tối thiểu (đ)'
      :'Giá trị đơn tối thiểu (đ)';
    document.getElementById('promoMinimumHelp').textContent=productPromotion
      ?'Tính trên tổng tiền hàng của các sản phẩm được chọn cho khuyến mãi, trước khi giảm. Nhập 0 nếu không yêu cầu ngưỡng.'
      :'Tính trên tổng tiền hàng sau khi đã giảm theo sản phẩm.';
  };
  type.addEventListener('change',updatePromotionFields);
  updatePromotionFields();
  document.getElementById('promoProductSearch').addEventListener('input',event=>{
    const term=event.target.value.trim().toLowerCase();
    document.querySelectorAll('#promoProducts label').forEach(label=>{
      label.style.display=label.dataset.promoProduct.includes(term)?'flex':'none';
    });
  });
}

function renderEmployees(){
  const currentUser=JSON.parse(localStorage.getItem('bhxCurrentUser')||'{}');
  const canManagePermissions=['Quản lý','Quản trị'].includes(currentUser.role);
  const permissionCard=canManagePermissions?`
    <div class="panel" style="overflow:auto;margin-bottom:16px">
      <div class="panel-header"><h2>Lưới phân quyền thanh điều hướng</h2></div>
      <table id="permissionTable">
        <thead><tr><th>Chức năng</th><th>Nhân viên bán hàng</th><th>Quản lý</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>`:'';
  document.getElementById('pageContent').innerHTML=`${permissionCard}${tableToolbar('Tìm nhân viên')}<div class="table-wrap"><table><thead><tr><th>Mã NV</th><th>Họ tên</th><th>Số điện thoại</th><th>Địa chỉ</th><th>Nhóm quyền</th><th>Trạng thái</th><th>Tên đăng nhập</th><th></th></tr></thead><tbody>${employees.map((r,index)=>`<tr>${r.slice(0,6).map((v,i)=>i===5?`<td><span class="tag ${v==='Đang làm việc'?'green':'orange'}">${esc(v)}</span></td>`:`<td>${esc(v)}</td>`).join('')}<td>${esc(r[6]||'—')}</td><td><div class="table-actions"><button onclick="openEmployeeModal(${index})">Sửa</button></div></td></tr>`).join('')}</tbody></table></div><button class="primary-button" style="margin-top:14px" onclick="openEmployeeModal()">Thêm nhân viên</button>`;
  setupTableSearch();
  if(canManagePermissions)setupEmployeePermissionGrid();
}
function setupEmployeePermissionGrid(){
  const table=document.querySelector('#permissionTable tbody');
  table.innerHTML=permissionFeatures.map(feature=>`
    <tr>
      <td><strong>${feature.name}</strong></td>
      ${[[1,'Nhân viên bán hàng'],[2,'Quản lý']].map(([roleId,role])=>`
        <td><input type="checkbox" class="permission-check" data-role-id="${roleId}" data-function-id="${feature.id}" ${rolePermissions[roleId]?.includes(feature.id)?'checked':''} ${roleId===2&&feature.id===5?'disabled title="Cần thiết để quản lý nhân viên và phân quyền"':''}></td>
      `).join('')}
    </tr>`).join('');

  table.querySelectorAll('.permission-check').forEach(input=>{
    input.addEventListener('change',()=>{
      const roleId=Number(input.dataset.roleId);
      const functionId=Number(input.dataset.functionId);
      const previous=rolePermissions[roleId]||[];
      const functionIds=input.checked
        ?[...new Set([...previous,functionId])]
        :previous.filter(id=>id!==functionId);
      const roleCheckboxes=table.querySelectorAll(`.permission-check[data-role-id="${roleId}"]`);
      roleCheckboxes.forEach(checkbox=>checkbox.disabled=true);
      apiPost('permission_save',{role:roleId,functions:functionIds})
        .then(()=>{
          rolePermissions[roleId]=functionIds;
          const currentUser=JSON.parse(localStorage.getItem('bhxCurrentUser')||'{}');
          if(permissionRoleId(currentUser)===roleId){
            renderNav(currentUser);
            navigate(currentPage);
          }
          toast('Đã lưu phân quyền cho nhóm '+(roleId===1?'Nhân viên bán hàng':'Quản lý')+'.');
        })
        .catch(error=>{
          input.checked=previous.includes(functionId);
          toast(error.message,true);
        })
        .finally(()=>roleCheckboxes.forEach(checkbox=>{
          checkbox.disabled=Number(checkbox.dataset.roleId)===2&&Number(checkbox.dataset.functionId)===5;
        }));
    });
  });
}
function openEmployeeModal(index){
  const existing=typeof index==='number'?employees[index]:null;
  const existingRole=existing?.[4]==='Quản trị'?'Quản lý':existing?.[4];
  openModal(existing?'Sửa nhân viên và tài khoản':'Nhân viên và tài khoản',`
    <div class="form-grid">
      <div class="field"><label>Họ tên nhân viên</label><input id="employeeName" maxlength="100" value="${esc(existing?.[1]||'')}"></div>
      <div class="field"><label>Số điện thoại</label><input id="employeePhone" maxlength="10" inputmode="numeric" value="${esc(existing?.[2]||'')}"></div>
      <div class="field full"><label>Địa chỉ nhân viên</label><input id="employeeAddress" maxlength="200" value="${esc(existing?.[3]||'')}"></div>
      <div class="field"><label>Tên đăng nhập</label><input id="employeeUsername" maxlength="50" value="${esc(existing?.[6]||'')}"></div>
      <div class="field"><label>Mật khẩu</label><input id="employeePassword" type="password" maxlength="50" ${existing?'placeholder="Để trống nếu không đổi"':''}></div>
      <div class="field"><label>Trạng thái làm việc</label><select id="employeeStatus">${['Đang làm việc','Thử việc','Tạm nghỉ','Đã nghỉ việc'].map(v=>`<option ${existing?.[5]===v?'selected':''}>${v}</option>`).join('')}</select></div>
      <div class="field"><label>Nhóm quyền</label><select id="employeeRole">${['Nhân viên bán hàng','Quản lý'].map(v=>`<option ${existingRole===v?'selected':''}>${v}</option>`).join('')}</select></div>
    </div>`,
    ()=>{
      const name=document.getElementById('employeeName').value.trim();
      const phone=document.getElementById('employeePhone').value.trim();
      const address=document.getElementById('employeeAddress').value.trim();
      const username=document.getElementById('employeeUsername').value.trim();
      const password=document.getElementById('employeePassword').value;
      if(name.length<2||name.length>100){toast('Họ tên nhân viên phải từ 2 đến 100 ký tự.',true);return false}
      if(!/^0[35789][0-9]{8}$/.test(phone)){toast('Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.',true);return false}
      if(address.length>200){toast('Địa chỉ nhân viên không được quá 200 ký tự.',true);return false}
      if(!/^[a-zA-Z0-9_]{4,50}$/.test(username)){toast('Tên đăng nhập phải từ 4 đến 50 ký tự, không dấu và không khoảng trắng.',true);return false}
      if(!existing){
        if(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password)){toast('Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.',true);return false}
      }else if(password&&(password.length<6||password.length>50||password.trim()!==password||/\s/.test(password))){
        toast('Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.',true);return false
      }
      if(employees.some((e,i)=>i!==index&&e[2]===phone)){toast('Số điện thoại nhân viên đã tồn tại.',true);return false}
      if(existing){
        const employeeId=Number(existing[0].replace(/\D/g,''))||0;
        apiPost('employee_update',{
          id:employeeId,name,phone,address,username,password,
          status:['Đang làm việc','Thử việc','Tạm nghỉ','Đã nghỉ việc'].indexOf(document.getElementById('employeeStatus').value)+1
        }).then(async()=>{await loadDatabaseData();renderEmployees();toast('Đã cập nhật nhân viên.')}).catch(error=>toast(error.message,true));
      }
      if(!existing){
        apiPost('employee_save',{
          name,phone,address,username,password,
          role:document.getElementById('employeeRole').value,
          status:['Đang làm việc','Thử việc','Tạm nghỉ','Đã nghỉ việc'].indexOf(document.getElementById('employeeStatus').value)+1
        }).then(async()=>{await loadDatabaseData();renderEmployees();toast('Đã lưu nhân viên.')}).catch(error=>toast(error.message,true));
      }
    });
}
function renderInvoices(){
  document.getElementById('pageContent').innerHTML=`${tableToolbar('Số hóa đơn, số điện thoại hoặc thời gian')}<div class="table-wrap" id="invoiceTableWrap"></div>`;
  apiPost('invoices',{}).then(result=>{
    paidInvoices=result.items.map(h=>[
      'HD'+String(h.SoHD).padStart(6,'0'),
      new Date(h.NgayLap).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}),
      h.TenKH,h.TenNV,h.TenPhuongThuc,formatMoney(Number(h.TongThanhToan)),h.DiemTichLuy??Math.floor(Number(h.TongThanhToan)/100),h.TenTrangThaiHD,h.ChiTiet||[],
      {
        TongTienHang:Number(h.TongTienHang??((h.ChiTiet||[]).reduce((sum,line)=>sum+Number(line.TienHang??Number(line.SoLuong)*Number(line.DonGia))-Number(line.TienGiam||0),0))),
        TienGiamHoaDon:Number(h.TienGiamHoaDon??Math.max(0,(h.ChiTiet||[]).reduce((sum,line)=>sum+Number(line.ThanhTien||0),0)-Number(h.TongThanhToan||0))),
        TongThanhToan:Number(h.TongThanhToan||0)
      }
    ]);
    document.getElementById('invoiceTableWrap').innerHTML=`<table><thead><tr><th>Số hóa đơn</th><th>Ngày lập</th><th>Khách hàng</th><th>Nhân viên</th><th>Thanh toán</th><th>Tổng tiền</th><th>Điểm tích lũy</th><th>Trạng thái</th><th></th></tr></thead><tbody>${paidInvoices.map(r=>`<tr>${r.slice(0,8).map((v,i)=>i===7?`<td><span class="tag green">${v}</span></td>`:`<td>${v}</td>`).join('')}<td><button class="secondary-button" style="height:30px" onclick="viewInvoice('${r[0]}')">Xem</button></td></tr>`).join('')}</tbody></table>`;
    setupTableSearch();
  }).catch(error=>toast(error.message,true));
}
function viewInvoice(id){
  const invoice=paidInvoices.find(r=>r[0]===id);
  const details=Array.isArray(invoice?.[8])?invoice[8]:[];
  const grossSubtotal=details.reduce((sum,line)=>sum+Number(line.TienHang??Number(line.SoLuong)*Number(line.DonGia)),0);
  const productDiscount=details.reduce((sum,line)=>sum+Number(line.TienGiam||0),0);
  const invoiceMeta=invoice?.[9]||{};
  const invoiceDiscount=Number(invoiceMeta.TienGiamHoaDon||0);
  const detailRows=details.length?`
    <div class="table-wrap" style="margin:12px 0">
      <table class="invoice-detail-table"><thead><tr><th>Sản phẩm</th><th>Số lượng</th><th>Đơn giá</th><th>Tiền hàng</th><th>Tiền giảm</th><th>Thành tiền</th></tr></thead>
      <tbody>${details.map(line=>`<tr>
        <td><strong>${esc(line.TenSP||'')}</strong></td>
        <td>${Number(line.SoLuong||0)}</td>
        <td>${formatMoney(Number(line.DonGia||0))}</td>
        <td>${formatMoney(Number(line.TienHang??Number(line.SoLuong)*Number(line.DonGia)))}</td>
        <td>${formatMoney(Number(line.TienGiam||0))}</td>
        <td><strong>${formatMoney(Number(line.ThanhTien||0))}</strong></td>
      </tr>`).join('')}</tbody></table>
    </div>`:`<div class="empty-state" style="padding:16px">Hóa đơn này không có dòng sản phẩm được lưu trong dữ liệu chi tiết.</div>`;
  const itemSubtotal=details.length?grossSubtotal:Number(invoiceMeta.TongTienHang||0);
  const rowsAfterProductDiscount=details.length?grossSubtotal-productDiscount:Number(invoiceMeta.TongTienHang||0);
  openModal('Chi tiết '+id,`<div class="summary-row"><span>Khách hàng</span><strong>${esc(invoice?.[2]||'Khách vãng lai')}</strong></div><div class="summary-row"><span>Nhân viên</span><strong>${esc(invoice?.[3]||'')}</strong></div><div class="summary-row"><span>Phương thức thanh toán</span><strong>${esc(invoice?.[4]||'')}</strong></div><strong style="display:block;margin:14px 0 6px">Chi tiết mặt hàng</strong>${detailRows}<div class="summary-row"><span>Tổng tiền hàng</span><strong>${formatMoney(itemSubtotal)}</strong></div>${productDiscount?`<div class="summary-row"><span>Giảm theo sản phẩm</span><strong>− ${formatMoney(productDiscount)}</strong></div>`:''}<div class="summary-row"><span>Tiền hàng sau giảm sản phẩm</span><strong>${formatMoney(rowsAfterProductDiscount)}</strong></div><div class="summary-row"><span>Giảm khuyến mãi hóa đơn</span><strong>− ${formatMoney(invoiceDiscount)}</strong></div><div class="summary-row"><span>Điểm tích lũy của hóa đơn</span><strong>${esc(invoice?.[6]||0)} điểm</strong></div><div class="summary-row total"><span>Tổng thanh toán</span><strong>${formatMoney(invoiceMeta.TongThanhToan||Number((invoice?.[5]||'').replace(/[^\d]/g,'')))}</strong></div>`,
    ()=>{
      const printWindow=window.open('','_blank');
      if(!printWindow){toast('Trình duyệt đã chặn cửa sổ in hóa đơn.',true);return}
      const printDetails=details.map(line=>`<tr><td>${esc(line.TenSP||'')}</td><td>${Number(line.SoLuong||0)}</td><td>${formatMoney(Number(line.DonGia||0))}</td><td>${formatMoney(Number(line.TienGiam||0))}</td><td>${formatMoney(Number(line.ThanhTien||0))}</td></tr>`).join('');
      printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(id)}</title><style>body{font-family:Arial;padding:24px}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #ddd;text-align:left}.total{font-size:18px;font-weight:bold}</style></head><body><h2>Bách Hóa Xanh POS</h2><p>Hóa đơn: ${esc(id)}</p><p>Khách hàng: ${esc(invoice?.[2]||'Khách vãng lai')}<br>Nhân viên: ${esc(invoice?.[3]||'')}<br>Phương thức: ${esc(invoice?.[4]||'')}</p><table><thead><tr><th>Sản phẩm</th><th>Số lượng</th><th>Đơn giá</th><th>Giảm</th><th>Thành tiền</th></tr></thead><tbody>${printDetails}</tbody></table><p>Tổng tiền hàng: ${formatMoney(itemSubtotal)}<br>Giảm sản phẩm: ${formatMoney(productDiscount)}<br>Giảm hóa đơn: ${formatMoney(invoiceDiscount)}</p><p class="total">Điểm tích lũy hóa đơn: ${esc(invoice?.[6]||0)} điểm</p><p class="total">Tổng thanh toán: ${formatMoney(invoiceMeta.TongThanhToan||Number((invoice?.[5]||'').replace(/[^\d]/g,'')))}</p><script>window.onload=()=>window.print()<\/script></body></html>`);
      printWindow.document.close();
    });
}
function renderReports(){
  document.getElementById('pageContent').innerHTML=`
    <div class="toolbar">
      <div class="form-grid" style="width:auto;grid-template-columns:150px 150px">
        <div class="field"><label>Từ ngày</label><input id="reportFrom" type="date" value="2026-12-13"></div>
        <div class="field"><label>Đến ngày</label><input id="reportTo" type="date" value="2026-12-19"></div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="primary-button" id="viewReportButton">Xem báo cáo</button>
        <button class="secondary-button" id="exportExcelButton">Xuất Excel</button>
        <button class="secondary-button" id="exportPdfButton">Xuất PDF</button>
      </div>
    </div>
    <div id="reportResult">
      ${reportTable()}
    </div>`;
  document.getElementById('viewReportButton').addEventListener('click', viewReport);
  document.getElementById('exportExcelButton').addEventListener('click', exportReportExcel);
  document.getElementById('exportPdfButton').addEventListener('click', exportReportPdf);
  viewReport();
}

function reportDailyChart(daily){
  if(!daily.length)return '<div class="report-chart-empty">Không có hóa đơn đã thanh toán trong khoảng ngày này.</div>';
  const maxRevenue=Math.max(0,...daily.map(point=>Number(point.revenue)||0));
  const bars=daily.map(point=>{
    const revenue=Number(point.revenue)||0;
    const invoiceCount=Number(point.invoiceCount)||0;
    const date=String(point.date||'').slice(0,10);
    const parts=date.split('-');
    const label=parts.length===3?`${parts[2]}/${parts[1]}`:date;
    const height=maxRevenue>0&&revenue>0?Math.max(3,revenue/maxRevenue*100):0;
    const compactRevenue=revenue>=1000000
      ?`${(revenue/1000000).toFixed(1).replace('.',',')} tr`
      :revenue>=1000
        ?`${Math.round(revenue/1000).toLocaleString('vi-VN')}k`
        :`${revenue.toLocaleString('vi-VN')} đ`;
    return `<div class="report-day" title="${esc(`${date} · ${invoiceCount} hóa đơn · ${formatMoney(revenue)}`)}">
      <span class="report-day-value">${compactRevenue}</span>
      <div class="report-day-track"><span class="report-day-bar" style="height:${height}%"></span></div>
      <span class="report-day-label">${esc(label)}</span>
    </div>`;
  }).join('');
  return `<div class="report-daily-chart" role="img" aria-label="Biểu đồ doanh thu theo ngày">${bars}</div>`;
}

function reportPaymentChart(payments,totalRevenue){
  if(!payments.length)return '<div class="report-chart-empty">Chưa có dữ liệu thanh toán.</div>';
  return `<div class="report-payment-chart">${payments.map(payment=>{
    const revenue=Number(payment.revenue)||0;
    const share=totalRevenue>0?Math.max(0,Math.min(100,revenue/totalRevenue*100)):0;
    const methodClass=Number(payment.MaPhuongThuc)===1?'cash':Number(payment.MaPhuongThuc)===2?'wallet':Number(payment.MaPhuongThuc)===3?'card':'other';
    return `<div class="report-payment-item">
      <div class="report-payment-label"><strong>${esc(payment.TenPhuongThuc||'')}</strong><span>${formatMoney(revenue)}</span></div>
      <div class="report-payment-track" role="img" aria-label="${esc(`${share.toFixed(1)}% doanh thu`)}"><span class="report-payment-bar ${methodClass}" style="width:${share}%"></span></div>
      <small>${share.toFixed(1)}% doanh thu · ${Number(payment.invoiceCount)||0} hóa đơn</small>
    </div>`;
  }).join('')}</div>`;
}

function reportTable(summary=reportState.summary,payments=reportState.payments,daily=reportState.daily){
  const cash=payments.find(p=>p.MaPhuongThuc==1)?.revenue||0;
  const electronic=payments.find(p=>p.MaPhuongThuc==2)?.revenue||0;
  const card=payments.find(p=>p.MaPhuongThuc==3)?.revenue||0;
  return `
    <div class="stats-grid">
      <div class="stat-card"><span>Số hóa đơn đã thanh toán</span><strong>${Number(summary.invoiceCount||0)}</strong></div>
      <div class="stat-card"><span>Tổng doanh thu</span><strong>${formatMoney(Number(summary.revenue||0))}</strong></div>
      <div class="stat-card"><span>Tiền mặt</span><strong>${formatMoney(Number(cash))}</strong></div>
      <div class="stat-card"><span>Ví điện tử / thẻ</span><strong>${formatMoney(Number(electronic)+Number(card))}</strong></div>
    </div>
    <div class="report-charts">
      <section class="report-chart-card">
        <div class="report-chart-heading"><div><h2>Doanh thu theo ngày</h2><p>Chỉ tính hóa đơn đã thanh toán</p></div></div>
        <div class="report-daily-scroll">${reportDailyChart(daily)}</div>
      </section>
      <section class="report-chart-card">
        <div class="report-chart-heading"><div><h2>Cơ cấu doanh thu</h2><p>Theo phương thức thanh toán</p></div></div>
        ${reportPaymentChart(payments,Number(summary.revenue||0))}
      </section>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Phương thức thanh toán</th><th>Số hóa đơn</th><th>Doanh thu</th></tr></thead>
        <tbody>
          ${payments.map(p=>`<tr><td>${esc(p.TenPhuongThuc)}</td><td>${Number(p.invoiceCount)}</td><td><strong>${formatMoney(Number(p.revenue))}</strong></td></tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function viewReport(){
  const from = document.getElementById('reportFrom').value;
  const to = document.getElementById('reportTo').value;
  if(!from || !to){
    toast('Vui lòng nhập đầy đủ ngày bắt đầu và ngày kết thúc.', true);
    return;
  }
  if(from > to){
    toast('Ngày bắt đầu không được lớn hơn ngày kết thúc.', true);
    return;
  }
  apiPost('report',{from,to}).then(result=>{
    reportState={summary:result.summary,payments:result.payments,daily:result.daily||[]};
    document.getElementById('reportResult').innerHTML=reportTable(result.summary,result.payments,result.daily||[]);
  }).catch(error=>toast(error.message,true));
}

function getReportRangeText(){
  const from=document.getElementById('reportFrom')?.value||'';
  const to=document.getElementById('reportTo')?.value||'';
  return {from:from.split('-').reverse().join('/'),to:to.split('-').reverse().join('/')};
}

function getReportStatistics(){
  const invoiceCount=Number(reportState.summary.invoiceCount)||0;
  const revenue=Number(reportState.summary.revenue)||0;
  const bestDay=(reportState.daily||[]).reduce((best,day)=>{
    return !best||(Number(day.revenue)||0)>(Number(best.revenue)||0)?day:best;
  },null);
  return {invoiceCount,revenue,averageInvoice:invoiceCount?Math.round(revenue/invoiceCount):0,bestDay};
}

function reportDateText(value){
  const date=String(value||'').slice(0,10);
  const parts=date.split('-');
  return parts.length===3?`${parts[2]}/${parts[1]}/${parts[0]}`:date;
}

function reportShare(value,total){
  return total>0?Math.max(0,Math.min(100,(Number(value)||0)/total*100)):0;
}

function exportReportExcel(){
  const range=getReportRangeText();
  const stats=getReportStatistics();
  const bestDay=stats.bestDay?reportDateText(stats.bestDay.date):'Không có dữ liệu';
  const dailyRows=reportState.daily.length?reportState.daily.map(day=>{
    const invoiceCount=Number(day.invoiceCount)||0;
    const revenue=Number(day.revenue)||0;
    return `<tr><td>${esc(reportDateText(day.date))}</td><td>${invoiceCount}</td><td>${revenue}</td><td>${invoiceCount?Math.round(revenue/invoiceCount):0}</td><td>${reportShare(revenue,stats.revenue).toFixed(1)}%</td></tr>`;
  }).join(''):'<tr><td colspan="5">Không có hóa đơn đã thanh toán trong khoảng ngày này.</td></tr>';
  const paymentRows=reportState.payments.length?reportState.payments.map(payment=>{
    const revenue=Number(payment.revenue)||0;
    return `<tr><td>${esc(payment.TenPhuongThuc||'')}</td><td>${Number(payment.invoiceCount)||0}</td><td>${revenue}</td><td>${reportShare(revenue,stats.revenue).toFixed(1)}%</td></tr>`;
  }).join(''):'<tr><td colspan="4">Chưa có dữ liệu thanh toán.</td></tr>';
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>
    body{font-family:Arial,sans-serif;color:#1d2a22}h1{color:#08783a}h2{margin:24px 0 8px;color:#173a2a;font-size:16px}
    p{color:#59665e}table{width:100%;border-collapse:collapse;margin:8px 0 18px}
    th,td{border:1px solid #ccd8d0;padding:8px;text-align:left}th{background:#eaf7ef}
    .number{text-align:right}.total{font-weight:bold;background:#f4f8f5}
  </style></head><body>
    <h1>BÁO CÁO DOANH THU BÁCH HÓA XANH</h1>
    <p>Khoảng thời gian: ${esc(range.from)} - ${esc(range.to)} · Chỉ tính hóa đơn đã thanh toán</p>
    <h2>Tổng quan</h2>
    <table><thead><tr><th>Chỉ tiêu</th><th>Giá trị</th></tr></thead><tbody>
      <tr><td>Tổng doanh thu</td><td>${stats.revenue}</td></tr>
      <tr><td>Số hóa đơn đã thanh toán</td><td>${stats.invoiceCount}</td></tr>
      <tr><td>Giá trị hóa đơn trung bình</td><td>${stats.averageInvoice}</td></tr>
      <tr><td>Ngày doanh thu cao nhất</td><td>${esc(bestDay)}</td></tr>
      <tr><td>Doanh thu ngày cao nhất</td><td>${Number(stats.bestDay?.revenue)||0}</td></tr>
    </tbody></table>
    <h2>Doanh thu chi tiết theo ngày</h2>
    <table><thead><tr><th>Ngày</th><th>Số hóa đơn</th><th>Doanh thu (₫)</th><th>Trung bình/hóa đơn (₫)</th><th>Tỷ trọng</th></tr></thead><tbody>
      ${dailyRows}
      <tr class="total"><td>Tổng cộng</td><td>${stats.invoiceCount}</td><td>${stats.revenue}</td><td>${stats.averageInvoice}</td><td>${stats.revenue? '100.0%':'0.0%'}</td></tr>
    </tbody></table>
    <h2>Doanh thu theo phương thức thanh toán</h2>
    <table><thead><tr><th>Phương thức</th><th>Số hóa đơn</th><th>Doanh thu (₫)</th><th>Tỷ trọng</th></tr></thead><tbody>
      ${paymentRows}
      <tr class="total"><td>Tổng cộng</td><td>${stats.invoiceCount}</td><td>${stats.revenue}</td><td>${stats.revenue?'100.0%':'0.0%'}</td></tr>
    </tbody></table>
  </body></html>`;
  const blob=new Blob(['\ufeff'+html],{type:'application/vnd.ms-excel;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;
  link.download='bao-cao-doanh-thu.xls';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast('Đã xuất báo cáo Excel.');
}

function exportReportPdf(){
  const range=getReportRangeText();
  const stats=getReportStatistics();
  const daily=reportState.daily||[];
  const bestDay=stats.bestDay?reportDateText(stats.bestDay.date):'Không có dữ liệu';
  const maxDailyRevenue=Math.max(0,...daily.map(day=>Number(day.revenue)||0));
  const dailyBars=daily.length?daily.map(day=>{
    const revenue=Number(day.revenue)||0;
    const height=maxDailyRevenue>0&&revenue>0?Math.max(3,revenue/maxDailyRevenue*100):0;
    return `<div class="day-bar" title="${esc(`${reportDateText(day.date)} · ${formatMoney(revenue)}`)}">
      <span>${esc(formatMoney(revenue))}</span><div class="bar-track"><i style="height:${height}%"></i></div><small>${esc(reportDateText(day.date))}</small>
    </div>`;
  }).join(''):'<p class="empty">Không có dữ liệu doanh thu theo ngày.</p>';
  const dailyRows=daily.length?daily.map(day=>{
    const invoiceCount=Number(day.invoiceCount)||0;
    const revenue=Number(day.revenue)||0;
    return `<tr><td>${esc(reportDateText(day.date))}</td><td>${invoiceCount}</td><td>${formatMoney(revenue)}</td><td>${formatMoney(invoiceCount?Math.round(revenue/invoiceCount):0)}</td><td>${reportShare(revenue,stats.revenue).toFixed(1)}%</td></tr>`;
  }).join(''):'<tr><td colspan="5">Không có hóa đơn đã thanh toán trong khoảng ngày này.</td></tr>';
  const paymentRows=reportState.payments.length?reportState.payments.map(payment=>{
    const revenue=Number(payment.revenue)||0;
    return `<tr><td>${esc(payment.TenPhuongThuc||'')}</td><td>${Number(payment.invoiceCount)||0}</td><td>${formatMoney(revenue)}</td><td>${reportShare(revenue,stats.revenue).toFixed(1)}%</td></tr>`;
  }).join(''):'<tr><td colspan="4">Chưa có dữ liệu thanh toán.</td></tr>';
  const printWindow=window.open('', '_blank');
  if(!printWindow){toast('Trình duyệt đã chặn cửa sổ xuất PDF.',true);return}
  printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Báo cáo doanh thu</title>
    <style>
      @page{size:A4 portrait;margin:14mm}
      *{box-sizing:border-box}
      body{font-family:"Segoe UI",Arial,sans-serif;color:#1d2a22;margin:0;font-size:11px}
      h1{color:#08783a;font-size:22px;margin:0 0 6px}h2{color:#173a2a;font-size:15px;margin:22px 0 8px}
      p{color:#59665e;margin:4px 0}.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:18px 0}
      .metric{border:1px solid #d5e2d8;border-radius:7px;padding:10px;background:#f4f8f5}
      .metric span{display:block;color:#59665e;font-size:10px}.metric strong{display:block;color:#08783a;font-size:14px;margin-top:5px}
      .insights{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .chart{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(52px,1fr);align-items:end;gap:7px;height:150px;padding:8px 0}
      .day-bar{display:grid;grid-template-rows:15px 112px 18px;gap:4px;text-align:center;min-width:0}
      .day-bar>span{font-size:8px;white-space:nowrap;overflow:hidden}.day-bar small{font-size:9px;color:#59665e}
      .bar-track{height:112px;display:flex;align-items:flex-end;border-bottom:1px solid #ccd8d0}
      .bar-track i{display:block;width:60%;margin:0 auto;background:#14833b;border-radius:4px 4px 0 0}
      .payment{margin:9px 0}.payment-label{display:flex;justify-content:space-between;margin-bottom:4px}
      .payment-track{height:8px;background:#edf2ee;border-radius:5px;overflow:hidden}.payment-track i{display:block;height:100%;background:#14833b}
      table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border:1px solid #ccd8d0;padding:7px;text-align:left}
      th{background:#eaf7ef}tfoot{font-weight:bold;background:#f4f8f5}.empty{padding:20px;text-align:center}
      @media print{thead{display:table-header-group}tr{break-inside:avoid}.metric,.bar-track i,.payment-track i{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    </style></head><body>
      <h1>Báo cáo doanh thu Bách Hóa Xanh</h1>
      <p>Khoảng thời gian: ${esc(range.from)} - ${esc(range.to)} · Chỉ tính hóa đơn đã thanh toán</p>
      <section class="summary">
        <div class="metric"><span>Tổng doanh thu</span><strong>${formatMoney(stats.revenue)}</strong></div>
        <div class="metric"><span>Số hóa đơn</span><strong>${stats.invoiceCount}</strong></div>
        <div class="metric"><span>Trung bình / hóa đơn</span><strong>${formatMoney(stats.averageInvoice)}</strong></div>
        <div class="metric"><span>Ngày cao nhất</span><strong>${esc(bestDay)}</strong></div>
      </section>
      <div class="insights">
        <section><h2>Doanh thu theo ngày</h2><div class="chart">${dailyBars}</div></section>
        <section><h2>Cơ cấu phương thức thanh toán</h2>${reportState.payments.map(payment=>{
          const revenue=Number(payment.revenue)||0;
          const share=reportShare(revenue,stats.revenue);
          return `<div class="payment"><div class="payment-label"><strong>${esc(payment.TenPhuongThuc||'')}</strong><span>${share.toFixed(1)}%</span></div>
            <div class="payment-track"><i style="width:${share}%"></i></div><small>${formatMoney(revenue)} · ${Number(payment.invoiceCount)||0} hóa đơn</small>
          </div>`;
        }).join('')||'<p class="empty">Chưa có dữ liệu thanh toán.</p>'}</section>
      </div>
      <p><strong>Ngày doanh thu cao nhất:</strong> ${esc(bestDay)} — ${formatMoney(Number(stats.bestDay?.revenue)||0)}</p>
      <h2>Chi tiết doanh thu từng ngày</h2>
      <table><thead><tr><th>Ngày</th><th>Số hóa đơn</th><th>Doanh thu</th><th>Trung bình/hóa đơn</th><th>Tỷ trọng</th></tr></thead>
        <tbody>${dailyRows}</tbody><tfoot><tr><td>Tổng cộng</td><td>${stats.invoiceCount}</td><td>${formatMoney(stats.revenue)}</td><td>${formatMoney(stats.averageInvoice)}</td><td>${stats.revenue?'100.0%':'0.0%'}</td></tr></tfoot>
      </table>
      <h2>Chi tiết theo phương thức thanh toán</h2>
      <table><thead><tr><th>Phương thức thanh toán</th><th>Số hóa đơn</th><th>Doanh thu</th><th>Tỷ trọng</th></tr></thead>
        <tbody>${paymentRows}</tbody><tfoot><tr><td>Tổng cộng</td><td>${stats.invoiceCount}</td><td>${formatMoney(stats.revenue)}</td><td>${stats.revenue?'100.0%':'0.0%'}</td></tr></tfoot>
      </table>
      <script>window.onload=()=>window.print();</script>
    </body></html>`);
  printWindow.document.close();
  toast('Đã mở cửa sổ PDF; chọn Lưu dưới dạng PDF.');
}
function renderShift(containerId='pageContent'){
  const container=document.getElementById(containerId);
  container.innerHTML=`
    <div class="toolbar">
      <div class="form-grid" style="width:auto;grid-template-columns:150px 120px 120px 180px">
        <div class="field"><label>Ngày</label><input id="shiftDate" type="date" value="2026-12-19"></div>
        <div class="field"><label>Giờ bắt đầu</label><input id="shiftFrom" type="time" value="08:00"></div>
        <div class="field"><label>Giờ kết thúc</label><input id="shiftTo" type="time" value="12:00"></div>
        <div class="field"><label>Nhân viên</label><select id="shiftEmployee"><option value="">Tất cả nhân viên</option><option value="2">Trần Thu Hằng</option><option value="1">Nguyễn Minh Quản</option></select></div>
      </div>
      <button class="primary-button" id="viewShiftButton">Xem ca</button>
    </div>
    <div id="shiftResult"></div>`;

  function applyShiftFilter(){
    const date=document.getElementById('shiftDate').value;
    const from=document.getElementById('shiftFrom').value;
    const to=document.getElementById('shiftTo').value;
    const employee=document.getElementById('shiftEmployee').value;
    if(!date||!from||!to){toast('Vui lòng nhập đầy đủ ngày và giờ ca.',true);return false}
    if(to<=from){toast('Giờ kết thúc ca phải sau giờ bắt đầu.',true);return false}

    apiPost('shift',{date,from,to,employee:Number(employee||0)}).then(result=>{
      const selected=result.items||[];
      if(!selected.length){
        document.getElementById('shiftResult').innerHTML='<div class="empty-state">Không có dữ liệu ca trong khoảng thời gian đã chọn.</div>';
        return;
      }
      const totals=selected.reduce((sum,r)=>({
        invoiceCount:sum.invoiceCount+Number(r.invoiceCount),
        cash:sum.cash+Number(r.cash),
        eWallet:sum.eWallet+Number(r.eWallet),
        card:sum.card+Number(r.card)
      }),{invoiceCount:0,cash:0,eWallet:0,card:0});
      const total=totals.cash+totals.eWallet+totals.card;
      document.getElementById('shiftResult').innerHTML=`
        <div class="stats-grid">
          <div class="stat-card"><span>Số hóa đơn</span><strong>${totals.invoiceCount}</strong></div>
          <div class="stat-card"><span>Doanh thu</span><strong>${formatMoney(total)}</strong></div>
          <div class="stat-card"><span>Tiền mặt ghi nhận</span><strong>${formatMoney(totals.cash)}</strong></div>
          <div class="stat-card"><span>Tiền mặt thực nhận</span><strong id="actualCashDisplay">${formatMoney(totals.cash)}</strong></div>
        </div>
        <div class="table-wrap"><table><thead><tr><th>Nhân viên</th><th>Số hóa đơn</th><th>Tiền mặt</th><th>Ví điện tử</th><th>Thẻ ngân hàng</th><th>Tổng ca</th></tr></thead><tbody>
          ${selected.map(r=>`<tr><td><strong>${esc(r.TenNV)}</strong></td><td>${Number(r.invoiceCount)}</td><td>${formatMoney(Number(r.cash))}</td><td>${formatMoney(Number(r.eWallet))}</td><td>${formatMoney(Number(r.card))}</td><td><strong>${formatMoney(Number(r.total))}</strong></td></tr>`).join('')}
        </tbody></table></div>
        <div class="panel" style="margin-top:14px;padding:16px">
          <div class="form-grid" style="grid-template-columns:220px 220px 1fr">
            <div class="field"><label>Tiền mặt thực nhận</label><input id="actualCash" type="number" min="0" value="${totals.cash}"></div>
            <div class="field"><label>Chênh lệch</label><input id="cashDiff" value="0 ₫" readonly></div>
            <div style="align-self:end;margin-bottom:5px"><span id="cashStatus" class="tag green">Khớp số tiền</span></div>
          </div>
        </div>`;
      document.getElementById('actualCash').addEventListener('input',()=>{
        const actual=Number(document.getElementById('actualCash').value);
        if(!Number.isFinite(actual)||actual<0){document.getElementById('cashDiff').value='Dữ liệu không hợp lệ';return}
        const diff=actual-totals.cash;
        document.getElementById('cashDiff').value=diff===0?'0 ₫':formatMoney(diff);
        document.getElementById('actualCashDisplay').textContent=formatMoney(actual);
        const status=document.getElementById('cashStatus');
        status.textContent=diff===0?'Khớp số tiền':diff>0?'Thực nhận thừa':'Thực nhận thiếu';
        status.className='tag '+(diff===0?'green':diff>0?'orange':'red');
      });
    }).catch(error=>{
      document.getElementById('shiftResult').innerHTML='<div class="empty-state">'+esc(error.message)+'</div>';
    });
    return true;
  }

  document.getElementById('viewShiftButton').addEventListener('click',applyShiftFilter);
  applyShiftFilter();
}

document.addEventListener('DOMContentLoaded',init);
