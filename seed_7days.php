<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';

$pdo=db();
if(!$pdo){http_response_code(500);exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');

$days=[
    '2026-12-13','2026-12-14','2026-12-15','2026-12-16',
    '2026-12-17','2026-12-18','2026-12-19'
];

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

$pdo->beginTransaction();
try{
    $detail=$pdo->prepare('DELETE c FROM CHI_TIET_HOA_DON c JOIN HOA_DON h ON h.SoHD=c.FK_SoHD WHERE DATE(h.NgayLap)>=? AND DATE(h.NgayLap)<=?');
    $detail->execute([$days[0],end($days)]);
    $invoice=$pdo->prepare('DELETE FROM HOA_DON WHERE DATE(NgayLap)>=? AND DATE(NgayLap)<=?');
    $invoice->execute([$days[0],end($days)]);

    $pdo->exec('UPDATE KHACH_HANG SET DiemTichLuy=0,FK_MaHang=1');
    $customerIds=[];
    $findCustomer=$pdo->prepare('SELECT MaKH FROM KHACH_HANG WHERE SDT=?');
    $insertCustomer=$pdo->prepare('INSERT INTO KHACH_HANG(TenKH,SDT,DiemTichLuy,FK_MaHang) VALUES(?,?,0,1)');
    foreach($customers as [$name,$phone]){
        $findCustomer->execute([$phone]);
        $id=$findCustomer->fetchColumn();
        if(!$id){$insertCustomer->execute([$name,$phone]);$id=(int)$pdo->lastInsertId();}
        $customerIds[]=(int)$id;
    }

    $promoProduct=$pdo->prepare('SELECT MaKM FROM KHUYEN_MAI WHERE TenKM=?');
    $promoInsert=$pdo->prepare('INSERT INTO KHUYEN_MAI(TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT) VALUES(?,?,?,?,?,?)');
    $promoProduct->execute(['Giảm giá nước giải khát']);
    $productPromotion=$promoProduct->fetchColumn();
    if(!$productPromotion){$promoInsert->execute(['Giảm giá nước giải khát',2,10,null,'2026-12-01','2026-12-31']);$productPromotion=(int)$pdo->lastInsertId();}
    $promoProduct->execute(['Mua từ 500 nghìn']);
    $invoicePromotion=$promoProduct->fetchColumn();
    if(!$invoicePromotion){$promoInsert->execute(['Mua từ 500 nghìn',1,5,500000,'2026-12-01','2026-12-31']);$invoicePromotion=(int)$pdo->lastInsertId();}
    $pdo->prepare('INSERT IGNORE INTO CHI_TIET_KM_SAN_PHAM(FK_MaKM,FK_MaSP)
                   SELECT ?,MaSP FROM SAN_PHAM WHERE Barcode=?')
        ->execute([$productPromotion,'8935000002004']);

    $pdo->exec('UPDATE SAN_PHAM SET SoLuongTon=300,NgayCapNhatTon=NOW()');
    $products=$pdo->query('SELECT MaSP,GiaBan,FK_MaDanhMuc FROM SAN_PHAM WHERE FK_MaTrangThaiSP=1')->fetchAll();

    $insertInvoice=$pdo->prepare('INSERT INTO HOA_DON(NgayLap,FK_MaKH,FK_MaNV,FK_MaPhuongThuc,FK_MaTrangThaiHD,FK_MaKM,TongTienHang,TienGiamHoaDon,TongThanhToan) VALUES(?,?,?,?,?,?,?,?,?)');
    $insertDetail=$pdo->prepare('INSERT INTO CHI_TIET_HOA_DON(FK_SoHD,FK_MaSP,FK_MaKM,SoLuong,DonGia,TienGiam,ThanhTien) VALUES(?,?,?,?,?,?,?)');
    $updateStock=$pdo->prepare('UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon-?,NgayCapNhatTon=NOW() WHERE MaSP=?');
    $pointsUpdate=$pdo->prepare('UPDATE KHACH_HANG SET DiemTichLuy=DiemTichLuy+? WHERE MaKH=?');

    $added=0;
    foreach($days as $dayIndex=>$day){
        $invoiceCount=38+$dayIndex*3+($dayIndex%2)*2;
        mt_srand(20261213+$dayIndex);
        for($i=0;$i<$invoiceCount;$i++){
            $hour=7+($i%12);
            $minute=mt_rand(0,59);
            $second=mt_rand(0,59);
            $employee=$i%3===0?1:2;
            $payment=1+mt_rand(0,2);
            $customerId=$i%4===0?null:$customerIds[array_rand($customerIds)];
            $lineCount=1+mt_rand(0,4);
            shuffle($products);
            $details=[];$subtotal=0;$used=[];
            foreach(array_slice($products,0,$lineCount) as $product){
                $id=(int)$product['MaSP'];if(isset($used[$id]))continue;
                $qty=1+mt_rand(0,2);$price=(int)$product['GiaBan'];
                $discount=0;$promo=null;
                if((int)$product['FK_MaDanhMuc']==2&&mt_rand(1,100)<=55){
                    $discount=intdiv($price*$qty*10,100);$promo=(int)$productPromotion;
                }
                $total=$price*$qty-$discount;
                $details[]=['id'=>$id,'qty'=>$qty,'price'=>$price,'discount'=>$discount,'promo'=>$promo,'total'=>$total];
                $subtotal+=$total;$used[$id]=true;
            }
            if(!$details)continue;
            $invoiceDiscount=$subtotal>=500000?intdiv($subtotal*5,100):0;
            $invoicePromo=$invoiceDiscount?$invoicePromotion:null;
            $grandTotal=$subtotal-$invoiceDiscount;
            $date=sprintf('%s %02d:%02d:%02d',$day,$hour,$minute,$second);
            $insertInvoice->execute([$date,$customerId,$employee,$payment,1,$invoicePromo,$subtotal,$invoiceDiscount,$grandTotal]);
            $invoiceId=(int)$pdo->lastInsertId();
            foreach($details as $d){
                $insertDetail->execute([$invoiceId,$d['id'],$d['promo'],$d['qty'],$d['price'],$d['discount'],$d['total']]);
                $updateStock->execute([$d['qty'],$d['id']]);
            }
            if($customerId){
                $points=intdiv($grandTotal,100);
                $pointsUpdate->execute([$points,$customerId]);
            }
            $added++;
        }
    }

    $tierUpdate=$pdo->prepare('UPDATE KHACH_HANG SET FK_MaHang=? WHERE MaKH=?');
    foreach($pdo->query('SELECT MaKH,DiemTichLuy FROM KHACH_HANG')->fetchAll() as $customer){
        $points=(int)$customer['DiemTichLuy'];
        $tier=$points>=30000?3:($points>=10000?2:1);
        $tierUpdate->execute([$tier,(int)$customer['MaKH']]);
    }
    $pdo->commit();
}catch(Throwable $e){
    if($pdo->inTransaction())$pdo->rollBack();
    throw $e;
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'days'=>$days,'added'=>$added],JSON_UNESCAPED_UNICODE);
