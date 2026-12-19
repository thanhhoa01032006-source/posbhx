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
['Gạo thơm Hải Hạt 5kg','Gạo & thực phẩm khô','8935000002001',138000,'túi',28,10],
['Gạo Tám Thái 5kg','Gạo & thực phẩm khô','8935000002002',125000,'túi',24,10],
['Gạo Hạt Ngọc Trời 5kg','Gạo & thực phẩm khô','8935000002003',152000,'túi',20,10],
['Nước suối Aquafina 500ml','Nước giải khát','8935000002004',5000,'chai',80,20],
['Nước suối Lavie 500ml','Nước giải khát','8935000002005',5000,'chai',75,20],
['Nước suối Satori 500ml','Nước giải khát','8935000002006',5000,'chai',70,20],
['Coca-Cola chai 1.5L','Nước giải khát','8935000002007',18000,'chai',50,15],
['Pepsi lon 330ml','Nước giải khát','8935000002008',10000,'lon',60,15],
['Sprite lon 330ml','Nước giải khát','8935000002009',10000,'lon',55,15],
['Trà xanh Không Độ 455ml','Nước giải khát','8935000002010',11000,'chai',65,15],
['Nước bù khoáng Number 1','Nước giải khát','8935000002011',8000,'chai',55,15],
['Nước tăng lực Sting','Nước giải khát','8935000002012',12000,'chai',50,15],
['Red Bull lon','Nước giải khát','8935000002013',12000,'lon',45,15],
['Trà chanh C2','Nước giải khát','8935000002014',8000,'chai',50,15],
['Sữa Milo Active 220ml','Sữa & sữa chua','8935000002015',12000,'hộp',40,12],
['Sữa TH true MILK 220ml','Sữa & sữa chua','8935000002016',9700,'hộp',50,12],
['Sữa tiệt trùng Vinamilk 220ml','Sữa & sữa chua','8935000002017',9700,'hộp',48,12],
['Sữa đặc Ông Thọ đỏ','Sữa & sữa chua','8935000002018',22000,'lon',30,10],
['Sữa chua Vinamilk 100g','Sữa & sữa chua','8935000002019',6500,'hộp',45,12],
['Yakult 5 chai','Sữa & sữa chua','8935000002020',24000,'lốc',35,10],
['TH true YOGURT','Sữa & sữa chua','8935000002021',12000,'hộp',35,10],
['Mì Omachi tôm chua cay','Mì & ăn liền','8935000002022',6500,'gói',90,30],
['Mì 3 Miền bò','Mì & ăn liền','8935000002023',4500,'gói',100,30],
['Mì Kokomi tôm','Mì & ăn liền','8935000002024',4500,'gói',95,30],
['Mì Modern lẩu tôm','Mì & ăn liền','8935000002025',5500,'gói',80,30],
['Phở ăn liền Acecook','Mì & ăn liền','8935000002026',12000,'gói',60,20],
['Nước mắm Nam Ngư 750ml','Dầu ăn & gia vị','8935000002027',39000,'chai',35,10],
['Nước tương Chinsu 500ml','Dầu ăn & gia vị','8935000002028',24000,'chai',40,10],
['Tương ớt Cholimex 270g','Dầu ăn & gia vị','8935000002029',22000,'chai',42,10],
['Tương ớt Chinsu 250g','Dầu ăn & gia vị','8935000002030',18000,'chai',44,10],
['Hạt nêm Knorr thịt thăn','Dầu ăn & gia vị','8935000002031',30000,'gói',38,10],
['Bột ngọt Ajinomoto 400g','Dầu ăn & gia vị','8935000002032',28000,'gói',36,10],
['Đường tinh luyện Biên Hòa 1kg','Dầu ăn & gia vị','8935000002033',24000,'gói',45,10],
['Muối i-ốt 1kg','Dầu ăn & gia vị','8935000002034',12000,'gói',50,10],
['Nước mắm Phú Quốc 500ml','Dầu ăn & gia vị','8935000002035',52000,'chai',25,8],
['Ngũ cốc yến mạch','Ăn sáng & ngũ cốc','8935000002036',28000,'gói',35,10],
['Milo Active Go','Ăn sáng & ngũ cốc','8935000002037',110000,'hộp',20,8],
['Ovaltine hộp','Ăn sáng & ngũ cốc','8935000002038',98000,'hộp',18,8],
['Bánh Oreo','Bánh kẹo','8935000002039',26000,'gói',48,12],
['Bánh Chocopie','Bánh kẹo','8935000002040',55000,'hộp',30,10],
['Bánh AFC','Bánh kẹo','8935000002041',28000,'hộp',32,10],
['Kẹo Alpenliebe','Bánh kẹo','8935000002042',18000,'gói',50,12],
['Kẹo Mentos','Bánh kẹo','8935000002043',16000,'gói',55,12],
['Trà Lipton','Trà & cà phê','8935000002044',18000,'hộp',35,10],
['Trà Cozy','Trà & cà phê','8935000002045',24000,'hộp',30,10],
['Cà phê G7','Trà & cà phê','8935000002046',48000,'hộp',30,10],
['Cà phê Highlands','Trà & cà phê','8935000002047',55000,'hộp',25,8],
['Nước giặt OMO 2kg','Vệ sinh gia đình','8935000002048',95000,'túi',22,8],
['Nước giặt Tide 2kg','Vệ sinh gia đình','8935000002049',92000,'túi',20,8],
['Nước rửa chén Sunlight','Vệ sinh gia đình','8935000002050',39000,'chai',35,10],
['Nước xả Comfort','Vệ sinh gia đình','8935000002051',85000,'chai',25,8],
['Nước xả vải Downy','Vệ sinh gia đình','8935000002052',99000,'chai',20,8],
['Sữa tắm Lifebuoy','Chăm sóc cá nhân','8935000002053',65000,'chai',28,8],
['Sữa tắm Dove','Chăm sóc cá nhân','8935000002054',85000,'chai',24,8],
['Dầu gội Romon','Chăm sóc cá nhân','8935000002055',75000,'chai',20,8],
['Kem đánh răng P/S','Chăm sóc cá nhân','8935000002056',32000,'tuýp',45,10],
['Kem đánh răng Colgate','Chăm sóc cá nhân','8935000002057',39000,'tuýp',40,10],
['Dao cạo Gillette','Chăm sóc cá nhân','8935000002058',65000,'gói',15,5],
['Nước xả quần áo Enchanteur','Chăm sóc cá nhân','8935000002059',99000,'chai',18,5],
['Băng vệ sinh Diana','Chăm sóc cá nhân','8935000002060',45000,'gói',30,8],
['Giấy vệ sinh Bless You','Giấy & khăn','8935000002061',52000,'gói',30,10],
['Khăn giấy Pulppy','Giấy & khăn','8935000002062',28000,'gói',40,10],
['Pin Panasonic AA','Điện gia dụng','8935000002063',35000,'vỉ',25,8],
['Thịt heo xay CP','Thịt & đông lạnh','8935000002064',25000,'gói',20,8],
['Thịt ba rọi heo đông lạnh','Thịt & đông lạnh','8935000002065',35000,'gói',15,5],
['Cá basa phi lê đông lạnh','Thịt & đông lạnh','8935000002066',40000,'gói',12,5],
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
