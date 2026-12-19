<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
mb_internal_encoding('UTF-8');

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');
$pdo->exec('ALTER DATABASE bhx_pos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');

$categories=[
  1=>'Gạo & thực phẩm khô',
  2=>'Nước giải khát',
  3=>'Trứng & thịt',
  4=>'Sữa',
  5=>'Mì & ăn liền',
  6=>'Gia vị',
  7=>'Bánh & bơ sữa',
  8=>'Rau củ quả',
];
$categoryStmt=$pdo->prepare('UPDATE DANH_MUC_SP SET TenDanhMuc=? WHERE MaDanhMuc=?');
foreach($categories as $id=>$name){$categoryStmt->execute([$name,$id]);}

$products=[
  1=>'Gạo ST25 5kg',
  2=>'Nước suối Aquafina 1.5L',
  3=>'Trứng gà hộp 10 quả',
  4=>'Sữa tươi Vinamilk 1L',
  5=>'Mì Hảo Hảo tôm chua cay',
  6=>'Dầu ăn Neptune 1L',
  7=>'Coca-Cola lon 330ml',
  8=>'Bánh mì gối 350g',
  9=>'Rau cải xanh 500g',
];
$productStmt=$pdo->prepare('UPDATE SAN_PHAM SET TenSP=? WHERE MaSP=?');
foreach($products as $id=>$name){$productStmt->execute([$name,$id]);}

$employees=[
  1=>'Nguyễn Minh Quản',
  2=>'Trần Thu Hằng',
  3=>'Lê Quốc Bảo',
  4=>'Quản trị hệ thống',
];
$employeeStmt=$pdo->prepare('UPDATE NHAN_VIEN SET TenNV=? WHERE MaNV=?');
foreach($employees as $id=>$name){$employeeStmt->execute([$name,$id]);}

$groups=[
  1=>'Nhân viên bán hàng',
  2=>'Quản lý',
  3=>'Quản trị',
];
$groupStmt=$pdo->prepare('UPDATE NHOM_NGUOI_DUNG SET TenNhom=? WHERE MaNhom=?');
foreach($groups as $id=>$name){$groupStmt->execute([$name,$id]);}

$employeeStatuses=[
  1=>'Đang làm việc',2=>'Thử việc',3=>'Tạm nghỉ',4=>'Đã nghỉ việc',
];
$employeeStatusStmt=$pdo->prepare('UPDATE TRANG_THAI_NV SET TenTrangThaiNV=? WHERE MaTrangThaiNV=?');
foreach($employeeStatuses as $id=>$name){$employeeStatusStmt->execute([$name,$id]);}

$productStatuses=[1=>'Đang bán',2=>'Ngừng bán'];
$productStatusStmt=$pdo->prepare('UPDATE TRANG_THAI_SP SET TenTrangThaiSP=? WHERE MaTrangThaiSP=?');
foreach($productStatuses as $id=>$name){$productStatusStmt->execute([$name,$id]);}

$units=[
  1=>'túi',2=>'chai',3=>'hộp',4=>'hộp',5=>'gói',6=>'chai',7=>'lon',8=>'gói',9=>'gói',
];
$unitStmt=$pdo->prepare('UPDATE SAN_PHAM SET DonViTinh=? WHERE MaSP=?');
foreach($units as $id=>$name){$unitStmt->execute([$name,$id]);}

$paymentNames=[1=>'Tiền mặt',2=>'Ví điện tử',3=>'Thẻ ngân hàng'];
$paymentStmt=$pdo->prepare('UPDATE PHUONG_THUC_THANH_TOAN SET TenPhuongThuc=? WHERE MaPhuongThuc=?');
foreach($paymentNames as $id=>$name){$paymentStmt->execute([$name,$id]);}

$invoiceStatuses=[1=>'Đã thanh toán',2=>'Đã hủy'];
$invoiceStatusStmt=$pdo->prepare('UPDATE TRANG_THAI_HOA_DON SET TenTrangThaiHD=? WHERE MaTrangThaiHD=?');
foreach($invoiceStatuses as $id=>$name){$invoiceStatusStmt->execute([$name,$id]);}

$promotionTypes=[1=>'Giảm theo hóa đơn',2=>'Giảm theo sản phẩm'];
$promotionTypeStmt=$pdo->prepare('UPDATE LOAI_KHUYEN_MAI SET TenLoaiKM=? WHERE MaLoaiKM=?');
foreach($promotionTypes as $id=>$name){$promotionTypeStmt->execute([$name,$id]);}

$membershipNames=[1=>'Chưa có hạng',2=>'Bạc',3=>'Vàng'];
$membershipStmt=$pdo->prepare('UPDATE HANG_THANH_VIEN SET TenHang=? WHERE MaHang=?');
foreach($membershipNames as $id=>$name){$membershipStmt->execute([$name,$id]);}

$imagePaths=[
  1=>'images/gao-thom-dac-san-me-gao-st25-tui-5kg.jpg',
  2=>'images/nuoc-tinh-khiet-aquafina-500ml.jpg',
  3=>'images/hop-10-trung-ga-tuoi-tfood.jpg',
  4=>'images/sua-tuoi-tiet-trung-it-duong-th-true-milk-bich-220ml.jpg',
  5=>'images/Mì Hảo Hảo vị tôm chua cay gói 75g.webp',
  6=>'images/dau-an-thuong-hang-neptune-light-chai-1-lit.webp',
  7=>'images/6-lon-nuoc-ngot-coca-cola-320ml.webp',
  8=>'images/banh-mi-nhan-sua-chua-horsh-goi-110g.webp',
  9=>'images/rau-muong-hat-goi-300g.jpg',
];
$imageStmt=$pdo->prepare('UPDATE SAN_PHAM SET HinhAnh=? WHERE MaSP=?');
foreach($imagePaths as $id=>$path){
  if($id===1){continue;}
  $imageStmt->execute([$path,$id]);
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'message'=>'Đã sửa dữ liệu tiếng Việt UTF-8'],JSON_UNESCAPED_UNICODE);
