<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
mb_internal_encoding('UTF-8');

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');
$pdo->exec('ALTER TABLE SAN_PHAM MODIFY HinhAnh MEDIUMBLOB');
$column=$pdo->query("SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA='bhx_pos' AND TABLE_NAME='SAN_PHAM' AND COLUMN_NAME='LoaiHinhAnh'")->fetchColumn();
if((int)$column===0){
    $pdo->exec('ALTER TABLE SAN_PHAM ADD COLUMN LoaiHinhAnh VARCHAR(20) AFTER HinhAnh');
}

$rows=$pdo->query('SELECT MaSP,HinhAnh FROM SAN_PHAM')->fetchAll();
$migrated=0;
$update=$pdo->prepare('UPDATE SAN_PHAM SET HinhAnh=?,LoaiHinhAnh=?,NgayCapNhatTon=NOW() WHERE MaSP=?');

foreach($rows as $row){
    $value=$row['HinhAnh'];
    if(is_string($value)&&str_starts_with($value,'images/')){
        $path=__DIR__.DIRECTORY_SEPARATOR.str_replace('/','\\',$value);
        if(!is_file($path))continue;
        $blob=file_get_contents($path);
        if($blob===false)continue;
        $finfo=new finfo(FILEINFO_MIME_TYPE);
        $mime=$finfo->buffer($blob)?:'image/jpeg';
        $update->bindParam(1,$blob,PDO::PARAM_LOB);
        $update->bindValue(2,$mime);
        $update->bindValue(3,(int)$row['MaSP'],PDO::PARAM_INT);
        $update->execute();
        $migrated++;
    }
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'migrated'=>$migrated],JSON_UNESCAPED_UNICODE);
