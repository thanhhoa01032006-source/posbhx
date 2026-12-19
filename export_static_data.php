<?php
declare(strict_types=1);
require_once __DIR__.'/config.php';

$pdo=db();
if(!$pdo){exit('Không thể kết nối MySQL');}
$pdo->exec('SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci');
$days=[
    '2026-12-13','2026-12-14','2026-12-15','2026-12-16',
    '2026-12-17','2026-12-18','2026-12-19'
];

$reports=[];
$shifts=[];
$invoiceStmt=$pdo->query('SELECT hd.SoHD,hd.NgayLap,COALESCE(kh.TenKH,\'Khách vãng lai\') TenKH,
        COALESCE(kh.SDT,\'\') SDT,nv.TenNV,pt.TenPhuongThuc,tt.TenTrangThaiHD,
        hd.TongTienHang,hd.TienGiamHoaDon,hd.TongThanhToan,
        FLOOR(hd.TongThanhToan/100) AS DiemTichLuy
    FROM HOA_DON hd
    JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
    JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
    JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
    LEFT JOIN KHACH_HANG kh ON kh.MaKH=hd.FK_MaKH
    ORDER BY hd.NgayLap DESC');

$detailStmt=$pdo->prepare('SELECT sp.TenSP,ct.SoLuong,ct.DonGia,(ct.SoLuong*ct.DonGia) AS TienHang,ct.TienGiam,ct.ThanhTien
    FROM CHI_TIET_HOA_DON ct JOIN SAN_PHAM sp ON sp.MaSP=ct.FK_MaSP
    WHERE ct.FK_SoHD=? ORDER BY sp.TenSP');
$invoiceMap=[];
$invoices=$invoiceStmt->fetchAll();
foreach($invoices as &$invoice){
    $detailStmt->execute([(int)$invoice['SoHD']]);
    $invoice['ChiTiet']=$detailStmt->fetchAll();
    $day=substr((string)$invoice['NgayLap'],0,10);
    $invoiceMap[$day][]=$invoice;
}
unset($invoice);

foreach($days as $day){
    $summaryStmt=$pdo->prepare('SELECT COUNT(*) invoiceCount,COALESCE(SUM(TongThanhToan),0) revenue FROM HOA_DON WHERE FK_MaTrangThaiHD=1 AND DATE(NgayLap)=?');
    $summaryStmt->execute([$day]);
    $summary=$summaryStmt->fetch();

    $paymentStmt=$pdo->prepare('SELECT pt.MaPhuongThuc,pt.TenPhuongThuc,COUNT(*) invoiceCount,COALESCE(SUM(hd.TongThanhToan),0) revenue
        FROM HOA_DON hd JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
        WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)=?
        GROUP BY pt.MaPhuongThuc,pt.TenPhuongThuc ORDER BY pt.MaPhuongThuc');
    $paymentStmt->execute([$day]);
    $reports[$day]=[
        'summary'=>['invoiceCount'=>(int)$summary['invoiceCount'],'revenue'=>(int)$summary['revenue']],
        'payments'=>$paymentStmt->fetchAll()
    ];

    $shiftStmt=$pdo->prepare('SELECT nv.MaNV,nv.TenNV,COUNT(*) invoiceCount,
        COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=1 THEN hd.TongThanhToan ELSE 0 END),0) cash,
        COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=2 THEN hd.TongThanhToan ELSE 0 END),0) eWallet,
        COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=3 THEN hd.TongThanhToan ELSE 0 END),0) card,
        COALESCE(SUM(hd.TongThanhToan),0) total
        FROM HOA_DON hd JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
        JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
        WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)=?
        GROUP BY nv.MaNV,nv.TenNV ORDER BY nv.MaNV');
    $shiftStmt->execute([$day]);
    $shifts[$day]=$shiftStmt->fetchAll();
}

$json=json_encode(['days'=>$days,'reports'=>$reports,'shifts'=>$shifts,'invoices'=>$invoiceMap],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
file_put_contents(__DIR__.'/assets/js/static-demo-data.js','window.STATIC_DEMO_DATA = '.$json.';');

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success'=>true,'days'=>count($days),'reports'=>count($reports)],JSON_UNESCAPED_UNICODE);
