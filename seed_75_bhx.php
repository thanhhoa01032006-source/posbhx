<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');

$items=[
['Gạo ST25 5kg','Gạo & thực phẩm khô','8935000001001',145000,'túi',32,10],
['Nước suối Aquafina 1.5L','Nước giải khát','8935000001002',12000,'chai',18,20],
['Trứng gà hộp 10 quả','Trứng & thịt','8935000001003',38000,'hộp',45,15],
['Sữa tươi Vinamilk 1L','Sữa & sữa chua','8935000001004',35000,'hộp',8,12],
['Mì Hảo Hảo tôm chua cay','Mì & ăn liền','8935000001005',4500,'gói',120,30],
['Dầu ăn Neptune 1L','Dầu ăn & gia vị','8935000001006',62000,'chai',14,8],
['Coca-Cola lon 330ml','Nước giải khát','8935000001007',10000,'lon',0,20],
['Bánh mì gối 350g','Bánh & bơ sữa','8935000001008',28000,'gói',22,10],
['Rau cải xanh 500g','Rau củ quả','8935000001009',18000,'gói',5,8],
['4 túi gạo thơm đặc sản Neptune ST25 5kg','Gạo & thực phẩm khô','8935000002001',636000,'túi',28,10],
['Gạo dẻo thơm Gạo Ơi túi 2kg','Gạo & thực phẩm khô','8935000002002',39000,'túi',24,10],
['5 túi gạo dẻo thơm Bách hoá XANH 5kg','Gạo & thực phẩm khô','8935000002003',495000,'túi',20,10],
['Nước suối Aquafina 500ml','Nước giải khát','8935000002004',5000,'chai',80,20],
['Nước suối Lavie 500ml','Nước giải khát','8935000002005',5000,'chai',75,20],
['Nước suối Satori 500ml','Nước giải khát','8935000002006',5000,'chai',70,20],
['Coca-Cola chai 1.5L','Nước giải khát','8935000002007',18000,'chai',50,15],
['Pepsi lon 330ml','Nước giải khát','8935000002008',10000,'lon',60,15],
['Sprite lon 330ml','Nước giải khát','8935000002009',10000,'lon',55,15],
['Trà xanh C2 hương chanh 455ml','Nước giải khát','8935000002010',11000,'chai',65,15],
['Nước bù khoáng Number 1','Nước giải khát','8935000002011',8000,'chai',55,15],
['Lốc 6 chai nước tăng lực Sting hương dâu 500ml','Nước giải khát','8935000002012',12000,'chai',50,15],
['Red Bull lon','Nước giải khát','8935000002013',12000,'lon',45,15],
['Trà chanh Tea Plus Yuzu chai 1 lít','Nước giải khát','8935000002014',16000,'chai',50,15],
['Lốc 4 hộp sữa lúa mạch có đường Milo 110ml','Sữa & sữa chua','8935000002015',21000,'hộp',40,12],
['Sữa tươi tiệt trùng có đường TH true MILK bịch 220ml','Sữa & sữa chua','8935000002016',9700,'hộp',50,12],
['Sữa dinh dưỡng có đường Vinamilk bịch 220ml','Sữa & sữa chua','8935000002017',8400,'hộp',48,12],
['Sữa đặc có đường Ông Thọ Đỏ tuýp 165g','Sữa & sữa chua','8935000002018',20000,'lon',30,10],
['Lốc 4 hộp sữa chua ăn ít đường Nutimilk 100g','Sữa & sữa chua','8935000002019',27500,'hộp',45,12],
['Lốc 5 chai sữa uống lên men Yakult 65ml','Sữa & sữa chua','8935000002020',24000,'lốc',35,10],
['Lốc 4 hộp sữa chua ít đường TH True Yogurt 100g','Sữa & sữa chua','8935000002021',30500,'hộp',35,10],
['Mì khoai tây Omachi tôm chua cay Thái ly 66g','Mì & ăn liền','8935000002022',11000,'gói',90,30],
['Mì 3 Miền Tôm sú chua cay nam bộ gói 75g','Mì & ăn liền','8935000002023',5300,'gói',100,30],
['Mì Kokomi tôm chua cay chanh ớt gói 75g','Mì & ăn liền','8935000002024',4700,'gói',95,30],
['Mì Modern lẩu Thái tôm ly 67g','Mì & ăn liền','8935000002025',9100,'gói',80,30],
['Phở bò Vifon gói 90g (có gói thịt thật)','Mì & ăn liền','8935000002026',18900,'gói',60,20],
['Nước mắm Nam Ngư Phú Quốc đậm đặc 32 độ đạm chai 500ml','Dầu ăn & gia vị','8935000002027',71000,'chai',35,10],
['Nước tương Chinsu 500ml','Dầu ăn & gia vị','8935000002028',24000,'chai',40,10],
['Tương ớt Cholimex 270g','Dầu ăn & gia vị','8935000002029',13700,'chai',42,10],
['Tương ớt Chinsu 250g','Dầu ăn & gia vị','8935000002030',18000,'chai',44,10],
['Hạt nêm Knorr thịt thăn, xương ống, tủy gói 400g','Dầu ăn & gia vị','8935000002031',39500,'gói',38,10],
['Bột ngọt hạt lớn Ajinomoto gói 454g','Dầu ăn & gia vị','8935000002032',37000,'gói',36,10],
['Đường thiên nhiên Biên Hòa 1kg','Dầu ăn & gia vị','8935000002033',38000,'gói',45,10],
['Muối sấy I-ốt Sosal Group gói 1kg','Dầu ăn & gia vị','8935000002034',8000,'gói',50,10],
['Nước mắm cao đạm Liên Thành nhãn bạc 30 độ đạm chai 500ml','Dầu ăn & gia vị','8935000002035',75000,'chai',25,8],
['Ngũ cốc dinh dưỡng VinaCafé B_fast bịch 500g','Ăn sáng & ngũ cốc','8935000002036',70500,'gói',35,10],
['Bột ngũ cốc ăn kiêng Việt Đài gói 525g','Ăn sáng & ngũ cốc','8935000002037',95000,'bịch',20,8],
['Yến mạch nguyên chất Yumfood hũ 800g','Ăn sáng & ngũ cốc','8935000002038',139000,'hũ',18,8],
['Bánh quy nhân kem vani Oreo gói 105g','Bánh kẹo','8935000002039',26000,'gói',48,12],
['Bánh chocopie Orion hộp 217.8g (6 cái)','Bánh kẹo','8935000002040',28000,'hộp',30,10],
['Bánh cracker vị rau AFC Dinh Dưỡng hộp 172g','Bánh kẹo','8935000002041',31000,'hộp',32,10],
['Kẹo mềm hương trái cây Alpenliebe 2Chew gói 84g','Bánh kẹo','8935000002042',18900,'gói',50,12],
['Kẹo ngậm không đường Mentos hương đào bạc hà hũ 17.5g','Bánh kẹo','8935000002043',20000,'gói',55,12],
['Trà Lipton Ice Tea chanh mật ong hộp 224g (16 gói x 12g)','Trà & cà phê','8935000002044',39000,'hộp',35,10],
['Trà Cozy hương đào hộp 50g (25 gói x 2g)','Trà & cà phê','8935000002045',34500,'hộp',30,10],
['Cà phê sữa G7 3 in 1 800g','Trà & cà phê','8935000002046',177000,'hộp',30,10],
['Cà phê sữa Highlands 235ml','Trà & cà phê','8935000002047',15800,'lon',25,8],
['Nước giặt OMO Matic Comfort cửa trước hương oải hương thư thái túi 2.1kg','Vệ sinh gia đình','8935000002048',115000,'túi',22,8],
['Nước giặt Ariel chuyên gia cửa trước hương sen nhài túi 3.05kg','Vệ sinh gia đình','8935000002049',179000,'túi',20,8],
['Nước rửa chén Sunlight khử mùi tanh matcha trà Nhật túi 1.9 lít','Vệ sinh gia đình','8935000002050',55000,'chai',35,10],
['Nước xả vải Comfort hoa trắng tinh khôi túi 2.3 lít','Vệ sinh gia đình','8935000002051',159000,'chai',25,8],
['Nước xả vải Gift hương nước hoa Dreamy túi 3.2kg','Vệ sinh gia đình','8935000002052',18000,'chai',20,8],
['Nước rửa tay Lifebuoy bạc bảo vệ chai 450ml','Chăm sóc cá nhân','8935000002053',74000,'chai',28,8],
['Sữa tắm serum Dove Pro-Ceramide Radiance sáng da rạng rỡ hoa Sakura & muối hồng 500g','Chăm sóc cá nhân','8935000002054',162000,'chai',24,8],
['Dầu gội hương nước hoa Romano Classic tóc chắc khoẻ 180g','Chăm sóc cá nhân','8935000002055',77500,'chai',20,8],
['Kem đánh răng P/S trắng răng muối hồng và hoa cúc 230g','Chăm sóc cá nhân','8935000002056',32000,'tuýp',45,10],
['Kem đánh răng Colgate MaxFresh tinh chất than tre cho hơi thở thơm mát và làm trắng răng 225g tặng bàn chải đánh răng lông mềm','Chăm sóc cá nhân','8935000002057',45000,'tuýp',40,10],
['Dao cạo râu Gillette Vector 3','Chăm sóc cá nhân','8935000002058',42000,'cái',15,5],
['Nước xả cho bé Comfort với công thức riêng dịu nhẹ cho da nhạy cảm 10 góix20ml','Chăm sóc cá nhân','8935000002059',21000,'gói',18,5],
['Băng vệ sinh Diana Super Night 4 miếng','Chăm sóc cá nhân','8935000002060',22500,'gói',30,8],
['10 cuộn giấy vệ sinh Bless You À La Vie 2 lớp','Giấy & khăn','8935000002061',99000,'cuộn',30,10],
['K10 gói khăn giấy bỏ túi Pulppy 3 lớp 10 tờ','Giấy & khăn','8935000002062',23000,'gói',40,10],
['Vỉ 4 viên pin tiểu AAA Panasonic Alkaline LR03T/4BPKV (LR03T/4B-V)','Điện gia dụng','8935000002063',63000,'vỉ',25,8],
['Thịt đùi heo C.P','Thịt & đông lạnh','8935000002064',29400,'gói',20,8],
['Ba chỉ bò Mỹ Hot pot An Gia Food gói 250g','Thịt & đông lạnh','8935000002065',125000,'gói',15,5],
['Cá basa phi lê đông lạnh','Thịt & đông lạnh','8935000002066',33750,'gói',12,5],
];

$categories=array_values(array_unique(array_column($items,1)));
$categoryIds=[];
$insertCategory=$pdo->prepare('INSERT INTO DANH_MUC_SP(TenDanhMuc) VALUES(?)');
$findCategory=$pdo->prepare('SELECT MaDanhMuc FROM DANH_MUC_SP WHERE TenDanhMuc=?');
foreach($categories as $category){
    $findCategory->execute([$category]);$id=$findCategory->fetchColumn();
    if(!$id){$insertCategory->execute([$category]);$id=(int)$pdo->lastInsertId();}
    $categoryIds[$category]=(int)$id;
}

$pdo->exec('UPDATE SAN_PHAM SET FK_MaTrangThaiSP=2');
$defaultImage=__DIR__.'/images/default.svg';
$defaultBlob=is_file($defaultImage)?file_get_contents($defaultImage):null;
$upsert=$pdo->prepare('INSERT INTO SAN_PHAM(TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,HinhAnh,LoaiHinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu)
VALUES(?,?,?,?,?,?,?,?,?,NOW(),?)
ON DUPLICATE KEY UPDATE TenSP=VALUES(TenSP),FK_MaDanhMuc=VALUES(FK_MaDanhMuc),FK_MaTrangThaiSP=VALUES(FK_MaTrangThaiSP),
GiaBan=VALUES(GiaBan),DonViTinh=VALUES(DonViTinh),SoLuongTon=VALUES(SoLuongTon),NgayCapNhatTon=NOW(),MucTonToiThieu=VALUES(MucTonToiThieu)');

$pdo->beginTransaction();
foreach($items as [$name,$category,$barcode,$price,$unit,$stock,$min]){
    $upsert->execute([$name,$barcode,$categoryIds[$category],1,$price,$unit,$defaultBlob,'image/svg+xml',$stock,$min]);
}
$pdo->commit();

$static=[];
$existingImages=[
1=>'assets/images/8935000001001.webp',2=>'assets/images/8935000001002.webp',3=>'assets/images/8935000001003.webp',
4=>'assets/images/8935000001004.webp',5=>'assets/images/8935000001005.webp',6=>'assets/images/8935000001006.webp',
7=>'assets/images/8935000001007.webp',8=>'assets/images/8935000001008.webp',9=>'assets/images/8935000001009.webp',
];
foreach($items as $index=>$item){
    $id=$index+1;
    $static[]=[
        'id'=>$id,'barcode'=>$item[2],'name'=>$item[0],'category'=>$item[1],'price'=>$item[3],
        'stock'=>$item[5],'min'=>$item[6],'unit'=>$item[4],'status'=>'Đang bán',
        'image'=>$existingImages[$id]??'assets/images/default.svg'
    ];
}
file_put_contents(__DIR__.'/assets/js/static-products.js','window.STATIC_PRODUCTS = '.json_encode($static,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES).';');

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'count'=>count($items)],JSON_UNESCAPED_UNICODE);
