<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');
$file=__DIR__.'/assets/js/static-products.js';
$text=file_get_contents($file);
$prefix='window.STATIC_PRODUCTS = ';
$json=json_decode(substr($text,strlen($prefix),-1),true);
if(!is_array($json)){exit('Không đọc được danh sách sản phẩm tĩnh');}

$update=$pdo->prepare('UPDATE SAN_PHAM SET HinhAnh=?,LoaiHinhAnh=?,NgayCapNhatTon=NOW() WHERE Barcode=?');
$count=0;
foreach($json as $product){
    $image=(string)($product['image']??'');
    if($image===''||str_ends_with($image,'default.svg'))continue;
    $path=__DIR__.'/'.str_replace('/','\\',$image);
    if(!is_file($path))continue;
    $blob=file_get_contents($path);
    $mime=(new finfo(FILEINFO_MIME_TYPE))->buffer($blob) ?: 'image/jpeg';
    $update->bindParam(1,$blob,PDO::PARAM_LOB);
    $update->bindValue(2,$mime);
    $update->bindValue(3,(string)$product['barcode']);
    $update->execute();
    $count++;
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'assigned'=>$count],JSON_UNESCAPED_UNICODE);
