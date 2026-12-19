<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';
$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');
$hash=password_hash('Bhx@123',PASSWORD_DEFAULT);
$stmt=$pdo->prepare('UPDATE TAI_KHOAN SET MatKhau=? WHERE TenDangNhap=?');
foreach(['quanly','nhanvien','quantri'] as $username){$stmt->execute([$hash,$username]);}
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'updated'=>3,'length'=>strlen($hash)],JSON_UNESCAPED_UNICODE);
