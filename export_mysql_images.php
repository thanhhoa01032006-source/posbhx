<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');

$outputDir=__DIR__.'/assets/images';
if(!is_dir($outputDir)&&!mkdir($outputDir,0775,true)){
    exit('Không thể tạo thư mục assets/images');
}

$rows=$pdo->query('SELECT MaSP,Barcode,HinhAnh,LoaiHinhAnh FROM SAN_PHAM WHERE HinhAnh IS NOT NULL')->fetchAll();
$map=[];
$count=0;

foreach($rows as $row){
    $blob=$row['HinhAnh'];
    if(!$blob)continue;

    $mime=(string)$row['LoaiHinhAnh'];
    $extension=$mime==='image/png'?'png':($mime==='image/jpeg'?'jpg':'webp');
    $filename=preg_replace('/[^0-9]/','',(string)$row['Barcode']).'.'.$extension;
    $path=$outputDir.'/'.$filename;

    if(file_put_contents($path,$blob)===false)continue;

    $map[(int)$row['MaSP']]='assets/images/'.$filename;
    $count++;
}

file_put_contents(
    __DIR__.'/assets/js/static-image-map.js',
    'window.STATIC_PRODUCT_IMAGES = '.json_encode($map,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES).';'
);

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'count'=>$count,'map'=>$map],JSON_UNESCAPED_UNICODE);
