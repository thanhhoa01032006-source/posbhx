<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');

$day='2026-12-19';
$stmt=$pdo->prepare('SELECT COUNT(*) FROM HOA_DON WHERE DATE(NgayLap)=?');
$stmt->execute([$day]);
if((int)$stmt->fetchColumn()>20){
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success'=>true,'message'=>'Dữ liệu demo của ngày 19/12/2026 đã tồn tại','added'=>0],JSON_UNESCAPED_UNICODE);
    exit;
}

$customers=[
    ['Nguyễn Thị Lan','0901234567'],
    ['Trần Văn Hùng','0912345678'],
    ['Lê Minh Châu','0923456789'],
    ['Phạm Thu Hà','0934567890'],
    ['Võ Quốc Bảo','0945678901'],
    ['Hoàng Ngọc Anh','0956789012'],
    ['Đỗ Thành Nam','0967890123'],
    ['Ngô Thảo Vy','0978901234'],
    ['Bùi Đức Long','0989012345'],
    ['Mai Khánh Linh','0990123456'],
];
$customerIds=[];
$customerStmt=$pdo->prepare('SELECT MaKH FROM KHACH_HANG WHERE SDT=?');
$customerInsert=$pdo->prepare('INSERT INTO KHACH_HANG(TenKH,SDT,DiemTichLuy,FK_MaHang) VALUES(?,?,0,1)');
foreach($customers as [$name,$phone]){
    $customerStmt->execute([$phone]);
    $id=$customerStmt->fetchColumn();
    if(!$id){
        $customerInsert->execute([$name,$phone]);
        $id=(int)$pdo->lastInsertId();
    }
    $customerIds[]=(int)$id;
}

$promotionCheck=$pdo->prepare('SELECT MaKM FROM KHUYEN_MAI WHERE TenKM=?');
$promotionInsert=$pdo->prepare('INSERT INTO KHUYEN_MAI(TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT) VALUES(?,?,?,?,?,?)');
$promotions=[
    ['Giảm giá nước giải khát','2',10,null,'2026-12-01','2026-12-31'],
    ['Mua từ 500 nghìn','1',5,500000,'2026-12-01','2026-12-31'],
];
$promotionIds=[];
foreach($promotions as [$name,$type,$percent,$minimum,$from,$to]){
    $promotionCheck->execute([$name]);
    $id=$promotionCheck->fetchColumn();
    if(!$id){
        $promotionInsert->execute([$name,$type,$percent,$minimum,$from,$to]);
        $id=(int)$pdo->lastInsertId();
    }
    $promotionIds[]=(int)$id;
}
$pdo->prepare('INSERT IGNORE INTO CHI_TIET_KM_SAN_PHAM(FK_MaKM,FK_MaSP)
               SELECT ?,MaSP FROM SAN_PHAM WHERE Barcode=?')
    ->execute([$promotionIds[0],'8935000001002']);

$pdo->exec('UPDATE SAN_PHAM SET SoLuongTon=GREATEST(SoLuongTon,300),NgayCapNhatTon=NOW()');

$productStmt=$pdo->query('SELECT MaSP,GiaBan,FK_MaDanhMuc,SoLuongTon FROM SAN_PHAM WHERE FK_MaTrangThaiSP=1 AND SoLuongTon>0');
$products=$productStmt->fetchAll();

$added=0;
$insertInvoice=$pdo->prepare('INSERT INTO HOA_DON(NgayLap,FK_MaKH,FK_MaNV,FK_MaPhuongThuc,FK_MaTrangThaiHD,FK_MaKM,TongTienHang,TienGiamHoaDon,TongThanhToan) VALUES(?,?,?,?,?,?,?,?,?)');
$insertDetail=$pdo->prepare('INSERT INTO CHI_TIET_HOA_DON(FK_SoHD,FK_MaSP,FK_MaKM,SoLuong,DonGia,TienGiam,ThanhTien) VALUES(?,?,?,?,?,?,?)');
$updateStock=$pdo->prepare('UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon-?,NgayCapNhatTon=NOW() WHERE MaSP=?');
$pointsUpdate=$pdo->prepare('UPDATE KHACH_HANG SET DiemTichLuy=DiemTichLuy+? WHERE MaKH=?');
$findStock=$pdo->prepare('SELECT SoLuongTon FROM SAN_PHAM WHERE MaSP=?');

mt_srand(20261219);
$pdo->beginTransaction();
try{
    for($i=0;$i<55;$i++){
        $hour=7+($i%12);
        $minute=mt_rand(0,59);
        $second=mt_rand(0,59);
        $time=sprintf('%02d:%02d:%02d',$hour,$minute,$second);
        $employee=($i%3===0)?1:2;
        $payment=mt_rand(1,3);
        $customerId=($i%4===0)?null:$customerIds[array_rand($customerIds)];
        $lineCount=mt_rand(1,5);
        shuffle($products);
        $details=[];
        $subtotal=0;
        $used=[];
        foreach(array_slice($products,0,$lineCount) as $product){
            $productId=(int)$product['MaSP'];
            if(isset($used[$productId]))continue;
            $findStock->execute([$productId]);
            $stock=(int)$findStock->fetchColumn();
            $qty=mt_rand(1,3);
            if($qty>$stock)continue;
            $price=(int)$product['GiaBan'];
            $lineDiscount=0;
            $promotionId=null;
            if((int)$product['FK_MaDanhMuc']==2&&mt_rand(1,100)<=60){
                $lineDiscount=intdiv($price*$qty*10,100);
                $promotionId=$promotionIds[0];
            }
            $lineTotal=$price*$qty-$lineDiscount;
            $details[]=['id'=>$productId,'qty'=>$qty,'price'=>$price,'discount'=>$lineDiscount,'promotion'=>$promotionId,'total'=>$lineTotal];
            $subtotal+=$lineTotal;
            $used[$productId]=true;
        }
        if(!$details)continue;
        $invoiceDiscount=0;
        $invoicePromotionId=null;
        if($subtotal>=500000){
            $invoiceDiscount=intdiv($subtotal*5,100);
            $invoicePromotionId=$promotionIds[1];
        }
        $total=$subtotal-$invoiceDiscount;
        $invoiceDate=$day.' '.$time;
        $insertInvoice->execute([$invoiceDate,$customerId,$employee,$payment,1,$invoicePromotionId,$subtotal,$invoiceDiscount,$total]);
        $invoiceId=(int)$pdo->lastInsertId();
        foreach($details as $detail){
            $insertDetail->execute([
                $invoiceId,$detail['id'],$detail['promotion'],$detail['qty'],$detail['price'],
                $detail['discount'],$detail['total']
            ]);
            $updateStock->execute([$detail['qty'],$detail['id']]);
        }
        if($customerId){
            $points=intdiv($total,100);
            $pointsUpdate->execute([$points,$customerId]);
        }
        $added++;
    }

    $tierStmt=$pdo->prepare('UPDATE KHACH_HANG SET FK_MaHang=? WHERE MaKH=?');
    $customerRows=$pdo->query('SELECT MaKH,DiemTichLuy FROM KHACH_HANG')->fetchAll();
    foreach($customerRows as $customer){
        $points=(int)$customer['DiemTichLuy'];
        $tier=$points>=30000?3:($points>=10000?2:1);
        $tierStmt->execute([$tier,(int)$customer['MaKH']]);
    }

    $pdo->commit();
}catch(Throwable $e){
    if($pdo->inTransaction())$pdo->rollBack();
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success'=>false,'message'=>$e->getMessage()],JSON_UNESCAPED_UNICODE);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode([
    'success'=>true,
    'message'=>'Đã tạo dữ liệu mẫu cho ngày 19/12/2026',
    'added'=>$added,
    'customers'=>count($customerIds),
],JSON_UNESCAPED_UNICODE);
