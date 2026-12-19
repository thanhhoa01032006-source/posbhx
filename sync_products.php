<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');

$staticPath=__DIR__.'/assets/js/static-products.js';
$sourceFile=__DIR__.'/products-sync.json';
if(is_file($sourceFile)){
    $json=json_decode(file_get_contents($sourceFile),true);
    if(!is_array($json)||count($json)!==75){
        exit('products-sync.json phải chứa đúng 75 sản phẩm.');
    }
}else{
    $text=is_file($staticPath)?file_get_contents($staticPath):'';
    $prefix='window.STATIC_PRODUCTS = ';
    if(!str_starts_with($text,$prefix))exit('Không đọc được danh sách sản phẩm tĩnh.');
    $json=json_decode(substr($text,strlen($prefix),-1),true);
    if(!is_array($json)||count($json)!==75){
        exit('Danh sách sản phẩm tĩnh phải chứa đúng 75 sản phẩm.');
    }
}

$categoryFind=$pdo->prepare('SELECT MaDanhMuc FROM DANH_MUC_SP WHERE TenDanhMuc=?');
$categoryInsert=$pdo->prepare('INSERT INTO DANH_MUC_SP(TenDanhMuc) VALUES(?)');
$upsert=$pdo->prepare('INSERT INTO SAN_PHAM(TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,HinhAnh,LoaiHinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu)
VALUES(?,?,?,?,?,?,?,?,?,NOW(),?)
ON DUPLICATE KEY UPDATE TenSP=VALUES(TenSP),FK_MaDanhMuc=VALUES(FK_MaDanhMuc),FK_MaTrangThaiSP=VALUES(FK_MaTrangThaiSP),
GiaBan=VALUES(GiaBan),DonViTinh=VALUES(DonViTinh),SoLuongTon=VALUES(SoLuongTon),NgayCapNhatTon=NOW(),MucTonToiThieu=VALUES(MucTonToiThieu)');

$pdo->beginTransaction();
$pdo->exec('UPDATE SAN_PHAM SET FK_MaTrangThaiSP=2');
foreach($json as $product){
    $name=trim((string)($product['name']??''));
    $barcode=trim((string)($product['barcode']??''));
    $category=trim((string)($product['category']??''));
    $price=(int)($product['price']??-1);
    $stock=(int)($product['stock']??-1);
    $min=(int)($product['min']??-1);
    $unit=trim((string)($product['unit']??''));
    $status=(($product['status']??'Đang bán')==='Đang bán')?1:2;
    if($name===''||!preg_match('/^[0-9]{13}$/',$barcode)||$category===''||$price<0||$stock<0||$min<0||$unit===''){
        throw new RuntimeException('Dữ liệu sản phẩm không hợp lệ: '.$barcode);
    }
    $categoryFind->execute([$category]);$categoryId=$categoryFind->fetchColumn();
    if(!$categoryId){$categoryInsert->execute([$category]);$categoryId=(int)$pdo->lastInsertId();}
    $upsert->execute([$name,$barcode,$categoryId,$status,$price,$unit,null,null,$stock,$min]);
}
$pdo->commit();

file_put_contents($staticPath,'window.STATIC_PRODUCTS = '.json_encode($json,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES).';');

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'count'=>count($json),'message'=>'Đã đồng bộ MySQL và file tĩnh GitHub'],JSON_UNESCAPED_UNICODE);
