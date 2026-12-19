USE bhx_pos;

ALTER TABLE SAN_PHAM MODIFY HinhAnh MEDIUMBLOB;
SET @column_exists=(SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA='bhx_pos' AND TABLE_NAME='SAN_PHAM' AND COLUMN_NAME='LoaiHinhAnh');
SET @sql=IF(@column_exists=0,'ALTER TABLE SAN_PHAM ADD COLUMN LoaiHinhAnh VARCHAR(20) AFTER HinhAnh','SELECT 1');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

UPDATE SAN_PHAM SET HinhAnh=CASE MaSP
  WHEN 1 THEN 'images/gao-thom-dac-san-me-gao-st25-tui-5kg.jpg'
  WHEN 2 THEN 'images/nuoc-tinh-khiet-aquafina-500ml.jpg'
  WHEN 3 THEN 'images/hop-10-trung-ga-tuoi-tfood.jpg'
  WHEN 4 THEN 'images/sua-tuoi-tiet-trung-it-duong-th-true-milk-bich-220ml.jpg'
  WHEN 5 THEN 'images/Mì Hảo Hảo vị tôm chua cay gói 75g.webp'
  WHEN 6 THEN 'images/dau-an-thuong-hang-neptune-light-chai-1-lit.webp'
  WHEN 7 THEN 'images/6-lon-nuoc-ngot-coca-cola-320ml.webp'
  WHEN 8 THEN 'images/banh-mi-nhan-sua-chua-horsh-goi-110g.webp'
  WHEN 9 THEN 'images/rau-muong-hat-goi-300g.jpg'
  ELSE HinhAnh
END;

INSERT INTO NHOM_NGUOI_DUNG (MaNhom, TenNhom)
VALUES (3,'Quản trị')
ON DUPLICATE KEY UPDATE TenNhom=VALUES(TenNhom);

INSERT INTO CHUC_NANG (MaChucNang, TenChucNang) VALUES
(1,'Bán hàng'),(2,'Sản phẩm'),(3,'Danh mục'),(4,'Khuyến mãi'),
(5,'Nhân viên'),(6,'Hóa đơn'),(7,'Báo cáo & Tổng kết ca'),(8,'Phân quyền')
ON DUPLICATE KEY UPDATE TenChucNang=VALUES(TenChucNang);

INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom, FK_MaChucNang)
SELECT 1, MaChucNang FROM CHUC_NANG
WHERE MaChucNang IN (1,6)
ON DUPLICATE KEY UPDATE FK_MaChucNang=VALUES(FK_MaChucNang);

INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom, FK_MaChucNang)
SELECT 2, MaChucNang FROM CHUC_NANG
WHERE MaChucNang IN (1,2,3,4,5,6,7,8)
ON DUPLICATE KEY UPDATE FK_MaChucNang=VALUES(FK_MaChucNang);

INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom, FK_MaChucNang)
SELECT 3, MaChucNang FROM CHUC_NANG
ON DUPLICATE KEY UPDATE FK_MaChucNang=VALUES(FK_MaChucNang);

INSERT IGNORE INTO DANH_MUC_SP (MaDanhMuc, TenDanhMuc) VALUES
(1,'Gạo & thực phẩm khô'),(2,'Nước giải khát'),(3,'Trứng & thịt'),
(4,'Sữa'),(5,'Mì & ăn liền'),(6,'Gia vị'),(7,'Bánh & bơ sữa'),(8,'Rau củ quả');

INSERT IGNORE INTO DANH_MUC_SP (TenDanhMuc) VALUES
('Sữa & sữa chua'),('Dầu ăn & gia vị'),('Ăn sáng & ngũ cốc'),
('Bánh kẹo'),('Trà & cà phê'),('Vệ sinh gia đình'),('Chăm sóc cá nhân'),
('Giấy & khăn'),('Điện gia dụng'),('Thịt & đông lạnh');

INSERT IGNORE INTO NHAN_VIEN
(MaNV,TenNV,SDT,NgayVaoLam,FK_MaDonVi,FK_MaTrangThaiNV) VALUES
(1,'Nguyễn Minh Quản','0901111111','2026-01-01',1,1),
(2,'Trần Thu Hằng','0902222222','2026-01-01',1,1),
(3,'Lê Quốc Bảo','0903333333','2026-06-01',1,2),
(4,'Quản trị hệ thống','0900000000','2026-01-01',1,1);

UPDATE NHAN_VIEN SET DiaChi='72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM' WHERE MaNV=1;
UPDATE NHAN_VIEN SET DiaChi='72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM' WHERE MaNV=2;
UPDATE NHAN_VIEN SET DiaChi='72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM' WHERE MaNV=3;
UPDATE NHAN_VIEN SET DiaChi='72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM' WHERE MaNV=4;

INSERT IGNORE INTO TAI_KHOAN (TenDangNhap,MatKhau,FK_MaNV) VALUES
('quanly','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',1),
('nhanvien','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',2),
('quantri','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',4);

INSERT IGNORE INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,1 FROM TAI_KHOAN WHERE TenDangNhap='nhanvien';

INSERT IGNORE INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,2 FROM TAI_KHOAN WHERE TenDangNhap='quanly';

INSERT IGNORE INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,3 FROM TAI_KHOAN WHERE TenDangNhap='quantri';

INSERT IGNORE INTO SAN_PHAM
(MaSP,TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,HinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu,HanSuDung) VALUES
(1,'Gạo ST25 5kg','8935000001001',1,1,145000,'túi','',32,NOW(),10,NULL),
(2,'Nước suối Aquafina 1.5L','8935000001002',2,1,12000,'chai','',18,NOW(),20,NULL),
(3,'Trứng gà hộp 10 quả','8935000001003',3,1,38000,'hộp','',45,NOW(),15,NULL),
(4,'Sữa tươi tiệt trùng ít đường TH True Milk 220ml','8935000001004',4,1,9700,'bịch','',8,NOW(),12,NULL),
(5,'Mì Hảo Hảo tôm chua cay','8935000001005',5,1,4500,'gói','',120,NOW(),30,NULL),
(6,'Dầu ăn Neptune 1L','8935000001006',6,1,62000,'chai','',14,NOW(),8,NULL),
(7,'6 lon Coca-Cola 320ml','8935000001007',2,1,10000,'lon','',0,NOW(),20,NULL),
(8,'Bánh quy bơ Danisa hộp 454g','8935000001008',7,1,28000,'hộp','',22,NOW(),10,NULL),
(9,'Rau cải xanh 500g','8935000001009',8,1,18000,'gói','',5,NOW(),8,NULL);

