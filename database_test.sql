CREATE DATABASE IF NOT EXISTS bhx_pos_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bhx_pos_test;

CREATE TABLE DON_VI (
  MaDonVi INT PRIMARY KEY,
  TenDonVi NVARCHAR(100) NOT NULL,
  DiaChi NVARCHAR(200)
) ENGINE=InnoDB;

CREATE TABLE TRANG_THAI_NV (
  MaTrangThaiNV INT PRIMARY KEY,
  TenTrangThaiNV NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE NHAN_VIEN (
  MaNV INT PRIMARY KEY AUTO_INCREMENT,
  TenNV NVARCHAR(100) NOT NULL,
  SDT VARCHAR(15) NOT NULL UNIQUE,
  DiaChi NVARCHAR(200),
  NgayVaoLam DATE NOT NULL,
  FK_MaDonVi INT NOT NULL,
  FK_MaTrangThaiNV INT NOT NULL,
  FOREIGN KEY (FK_MaDonVi) REFERENCES DON_VI(MaDonVi),
  FOREIGN KEY (FK_MaTrangThaiNV) REFERENCES TRANG_THAI_NV(MaTrangThaiNV)
) ENGINE=InnoDB;

CREATE TABLE TAI_KHOAN (
  MaTK INT PRIMARY KEY AUTO_INCREMENT,
  TenDangNhap VARCHAR(50) NOT NULL UNIQUE,
  MatKhau VARCHAR(255) NOT NULL,
  FK_MaNV INT NOT NULL UNIQUE,
  FOREIGN KEY (FK_MaNV) REFERENCES NHAN_VIEN(MaNV)
) ENGINE=InnoDB;

CREATE TABLE NHOM_NGUOI_DUNG (
  MaNhom INT PRIMARY KEY,
  TenNhom NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE CHUC_NANG (
  MaChucNang INT PRIMARY KEY,
  TenChucNang NVARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE CHI_TIET_NHOM_CHUC_NANG (
  FK_MaNhom INT NOT NULL,
  FK_MaChucNang INT NOT NULL,
  PRIMARY KEY (FK_MaNhom, FK_MaChucNang),
  FOREIGN KEY (FK_MaNhom) REFERENCES NHOM_NGUOI_DUNG(MaNhom),
  FOREIGN KEY (FK_MaChucNang) REFERENCES CHUC_NANG(MaChucNang)
) ENGINE=InnoDB;

CREATE TABLE CHI_TIET_NHOM_USER (
  FK_MaTK INT NOT NULL,
  FK_MaNhom INT NOT NULL,
  PRIMARY KEY (FK_MaTK, FK_MaNhom),
  FOREIGN KEY (FK_MaTK) REFERENCES TAI_KHOAN(MaTK),
  FOREIGN KEY (FK_MaNhom) REFERENCES NHOM_NGUOI_DUNG(MaNhom)
) ENGINE=InnoDB;

CREATE TABLE DANH_MUC_SP (
  MaDanhMuc INT PRIMARY KEY AUTO_INCREMENT,
  TenDanhMuc NVARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE TRANG_THAI_SP (
  MaTrangThaiSP INT PRIMARY KEY,
  TenTrangThaiSP NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE SAN_PHAM (
  MaSP INT PRIMARY KEY AUTO_INCREMENT,
  TenSP NVARCHAR(150) NOT NULL,
  Barcode VARCHAR(30) NOT NULL UNIQUE,
  FK_MaDanhMuc INT NOT NULL,
  FK_MaTrangThaiSP INT NOT NULL,
  GiaBan DECIMAL(12,0) NOT NULL CHECK (GiaBan >= 0),
  DonViTinh NVARCHAR(20) NOT NULL,
  HinhAnh MEDIUMBLOB,
  LoaiHinhAnh VARCHAR(20),
  SoLuongTon INT NOT NULL DEFAULT 0 CHECK (SoLuongTon >= 0),
  NgayCapNhatTon DATETIME NOT NULL,
  MucTonToiThieu INT NOT NULL CHECK (MucTonToiThieu >= 0),
  HanSuDung DATE,
  FOREIGN KEY (FK_MaDanhMuc) REFERENCES DANH_MUC_SP(MaDanhMuc),
  FOREIGN KEY (FK_MaTrangThaiSP) REFERENCES TRANG_THAI_SP(MaTrangThaiSP)
) ENGINE=InnoDB;

CREATE TABLE NHAP_HANG (
  MaNhap INT PRIMARY KEY AUTO_INCREMENT,
  NgayNhap DATETIME NOT NULL,
  FK_MaNV INT NOT NULL,
  FK_MaSP INT NOT NULL,
  SoLuong INT NOT NULL CHECK (SoLuong > 0),
  HanSuDung DATE,
  GhiChu NVARCHAR(255),
  FOREIGN KEY (FK_MaNV) REFERENCES NHAN_VIEN(MaNV),
  FOREIGN KEY (FK_MaSP) REFERENCES SAN_PHAM(MaSP)
) ENGINE=InnoDB;

CREATE TABLE LOAI_KHUYEN_MAI (
  MaLoaiKM INT PRIMARY KEY,
  TenLoaiKM NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE KHUYEN_MAI (
  MaKM INT PRIMARY KEY AUTO_INCREMENT,
  TenKM NVARCHAR(100) NOT NULL,
  FK_MaLoaiKM INT NOT NULL,
  PhanTramGiam DECIMAL(5,2) NOT NULL CHECK (PhanTramGiam > 0 AND PhanTramGiam <= 100),
  GiaTriDonToiThieu DECIMAL(12,0),
  NgayBD DATE NOT NULL,
  NgayKT DATE NOT NULL,
  CHECK (NgayKT >= NgayBD),
  FOREIGN KEY (FK_MaLoaiKM) REFERENCES LOAI_KHUYEN_MAI(MaLoaiKM)
) ENGINE=InnoDB;

CREATE TABLE CHI_TIET_KM_SAN_PHAM (
  FK_MaKM INT NOT NULL,
  FK_MaSP INT NOT NULL,
  PRIMARY KEY (FK_MaKM, FK_MaSP),
  FOREIGN KEY (FK_MaKM) REFERENCES KHUYEN_MAI(MaKM),
  FOREIGN KEY (FK_MaSP) REFERENCES SAN_PHAM(MaSP)
) ENGINE=InnoDB;

CREATE TABLE HANG_THANH_VIEN (
  MaHang INT PRIMARY KEY,
  TenHang NVARCHAR(50) NOT NULL UNIQUE,
  DiemToiThieu INT NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE KHACH_HANG (
  MaKH INT PRIMARY KEY AUTO_INCREMENT,
  TenKH NVARCHAR(100) NOT NULL,
  SDT VARCHAR(15) NOT NULL UNIQUE,
  DiemTichLuy INT NOT NULL DEFAULT 0 CHECK (DiemTichLuy >= 0),
  FK_MaHang INT NOT NULL,
  FOREIGN KEY (FK_MaHang) REFERENCES HANG_THANH_VIEN(MaHang)
) ENGINE=InnoDB;

CREATE TABLE PHUONG_THUC_THANH_TOAN (
  MaPhuongThuc INT PRIMARY KEY,
  TenPhuongThuc NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE TRANG_THAI_HOA_DON (
  MaTrangThaiHD INT PRIMARY KEY,
  TenTrangThaiHD NVARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE HOA_DON (
  SoHD INT PRIMARY KEY AUTO_INCREMENT,
  NgayLap DATETIME NOT NULL,
  FK_MaKH INT,
  FK_MaNV INT NOT NULL,
  FK_MaPhuongThuc INT NOT NULL,
  FK_MaTrangThaiHD INT NOT NULL,
  FK_MaKM INT,
  TongTienHang DECIMAL(12,0) NOT NULL,
  TienGiamHoaDon DECIMAL(12,0) NOT NULL,
  TongThanhToan DECIMAL(12,0) NOT NULL,
  FOREIGN KEY (FK_MaKH) REFERENCES KHACH_HANG(MaKH),
  FOREIGN KEY (FK_MaNV) REFERENCES NHAN_VIEN(MaNV),
  FOREIGN KEY (FK_MaPhuongThuc) REFERENCES PHUONG_THUC_THANH_TOAN(MaPhuongThuc),
  FOREIGN KEY (FK_MaTrangThaiHD) REFERENCES TRANG_THAI_HOA_DON(MaTrangThaiHD),
  FOREIGN KEY (FK_MaKM) REFERENCES KHUYEN_MAI(MaKM)
) ENGINE=InnoDB;

CREATE TABLE CHI_TIET_HOA_DON (
  FK_SoHD INT NOT NULL,
  FK_MaSP INT NOT NULL,
  FK_MaKM INT,
  SoLuong INT NOT NULL CHECK (SoLuong > 0),
  DonGia DECIMAL(12,0) NOT NULL,
  TienGiam DECIMAL(12,0) NOT NULL,
  ThanhTien DECIMAL(12,0) NOT NULL,
  PRIMARY KEY (FK_SoHD, FK_MaSP),
  FOREIGN KEY (FK_SoHD) REFERENCES HOA_DON(SoHD),
  FOREIGN KEY (FK_MaSP) REFERENCES SAN_PHAM(MaSP),
  FOREIGN KEY (FK_MaKM) REFERENCES KHUYEN_MAI(MaKM)
) ENGINE=InnoDB;

INSERT INTO DON_VI VALUES (1, 'Bách Hóa Xanh - 72 Vạn Kiếp', '72 Đường Vạn Kiếp, Bình Thạnh, TP.HCM');
INSERT INTO TRANG_THAI_NV VALUES (1,'Đang làm việc'),(2,'Thử việc'),(3,'Tạm nghỉ'),(4,'Đã nghỉ việc');
INSERT INTO NHOM_NGUOI_DUNG VALUES
(1,'Nhân viên bán hàng'),(2,'Quản lý'),(3,'Quản trị');
INSERT INTO CHUC_NANG VALUES
(1,'Bán hàng'),(2,'Sản phẩm'),(3,'Danh mục'),(4,'Khuyến mãi'),
(5,'Nhân viên'),(6,'Hóa đơn'),(7,'Báo cáo & Tổng kết ca'),(8,'Phân quyền'),(9,'Khách hàng');
INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom,FK_MaChucNang)
SELECT 1,MaChucNang FROM CHUC_NANG WHERE MaChucNang IN (1,2,6,9);
INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom,FK_MaChucNang)
SELECT 2,MaChucNang FROM CHUC_NANG WHERE MaChucNang IN (1,2,3,4,5,6,7,9);
INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom,FK_MaChucNang)
SELECT 3,MaChucNang FROM CHUC_NANG;
INSERT INTO TRANG_THAI_SP VALUES (1,'Đang bán'),(2,'Ngừng bán');
INSERT INTO LOAI_KHUYEN_MAI VALUES (1,'Giảm theo hóa đơn'),(2,'Giảm theo sản phẩm');
INSERT INTO PHUONG_THUC_THANH_TOAN VALUES (1,'Tiền mặt'),(2,'Ví điện tử'),(3,'Thẻ ngân hàng');
INSERT INTO TRANG_THAI_HOA_DON VALUES (1,'Đã thanh toán'),(2,'Đã hủy');
INSERT INTO HANG_THANH_VIEN VALUES (1,'Chưa có hạng',0),(2,'Bạc',10000),(3,'Vàng',30000);
INSERT IGNORE INTO DANH_MUC_SP (TenDanhMuc) VALUES
('Gạo & thực phẩm khô'),('Nước giải khát'),('Trứng & thịt'),('Sữa & sữa chua'),
('Mì & ăn liền'),('Dầu ăn & gia vị'),('Ăn sáng & ngũ cốc'),('Bánh kẹo'),
('Trà & cà phê'),('Vệ sinh gia đình'),('Chăm sóc cá nhân'),('Giấy & khăn'),
('Điện gia dụng'),('Thịt & đông lạnh'),('Bánh & bơ sữa'),('Rau củ quả');

-- Test data only. This file targets the separate bhx_pos_test database.
-- Demo accounts all use the password Bhx@123; never use them in production.
INSERT INTO NHAN_VIEN (MaNV,TenNV,SDT,DiaChi,NgayVaoLam,FK_MaDonVi,FK_MaTrangThaiNV) VALUES
(1,'Nguyễn Minh Quản','0901111111','72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM','2026-01-01',1,1),
(2,'Trần Thu Hằng','0902222222','72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM','2026-01-01',1,1),
(3,'Lê Quốc Bảo','0903333333','72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM','2026-06-01',1,2),
(4,'Quản trị hệ thống','0900000000','72 Vạn Kiếp, phường 3, quận Bình Thạnh, TP.HCM','2026-01-01',1,1);

INSERT INTO TAI_KHOAN (MaTK,TenDangNhap,MatKhau,FK_MaNV) VALUES
(1,'quanly','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',1),
(2,'nhanvien','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',2),
(3,'quantri','$2y$12$7ARcdAzbwtuhPr1abfgVquZ8QbbjgwGCwoyB0ACmFX8UY6emCobkC',4);

INSERT INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,1 FROM TAI_KHOAN WHERE TenDangNhap='nhanvien';
INSERT INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,2 FROM TAI_KHOAN WHERE TenDangNhap='quanly';
INSERT INTO CHI_TIET_NHOM_USER (FK_MaTK,FK_MaNhom)
SELECT MaTK,3 FROM TAI_KHOAN WHERE TenDangNhap='quantri';
INSERT INTO CHI_TIET_NHOM_CHUC_NANG (FK_MaNhom,FK_MaChucNang)
SELECT 2,MaChucNang FROM CHUC_NANG WHERE MaChucNang=8;

INSERT INTO SAN_PHAM
(MaSP,TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,HinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu,HanSuDung) VALUES
(1,'Gạo ST25 5kg','8935000001001',1,1,145000,'túi',NULL,27,'2026-12-19 08:00:00',10,NULL),
(2,'Nước suối Aquafina 1.5L','8935000001002',2,1,12000,'chai',NULL,18,'2026-12-19 08:00:00',20,NULL),
(3,'Trứng gà hộp 10 quả','8935000001003',3,1,38000,'hộp',NULL,45,'2026-12-19 08:00:00',15,NULL),
(4,'Sữa tươi Vinamilk 1L','8935000001004',4,1,35000,'hộp',NULL,8,'2026-12-19 08:00:00',12,NULL),
(5,'Mì Hảo Hảo tôm chua cay','8935000001005',5,1,4500,'gói',NULL,160,'2026-12-19 08:00:00',30,NULL),
(6,'Dầu ăn Neptune 1L','8935000001006',6,1,62000,'chai',NULL,14,'2026-12-19 08:00:00',8,NULL),
(7,'Coca-Cola lon 330ml','8935000001007',2,1,10000,'lon',NULL,0,'2026-12-19 08:00:00',20,NULL),
(8,'Bánh mì gối 350g','8935000001008',15,1,28000,'gói',NULL,22,'2026-12-19 08:00:00',10,NULL),
(9,'Rau cải xanh 500g','8935000001009',16,1,18000,'gói',NULL,5,'2026-12-19 08:00:00',8,NULL),
(10,'4 túi gạo thơm đặc sản Neptune ST25 5kg','8935000002001',1,1,636000,'túi',NULL,28,'2026-12-19 08:00:00',10,NULL),
(11,'Gạo dẻo thơm Gạo Ơi túi 2kg','8935000002002',1,1,39000,'túi',NULL,24,'2026-12-19 08:00:00',10,NULL),
(12,'5 túi gạo dẻo thơm Bách hoá XANH 5kg','8935000002003',1,1,495000,'túi',NULL,19,'2026-12-19 08:00:00',10,NULL),
(13,'Nước suối Aquafina 500ml','8935000002004',2,1,5000,'chai',NULL,80,'2026-12-19 08:00:00',20,NULL),
(14,'Nước suối Lavie 500ml','8935000002005',2,1,5000,'chai',NULL,75,'2026-12-19 08:00:00',20,NULL),
(15,'Nước suối Satori 500ml','8935000002006',2,1,5000,'chai',NULL,70,'2026-12-19 08:00:00',20,NULL),
(16,'Coca-Cola chai 1.5L','8935000002007',2,1,18000,'chai',NULL,50,'2026-12-19 08:00:00',15,NULL),
(17,'Pepsi lon 330ml','8935000002008',2,1,10000,'lon',NULL,60,'2026-12-19 08:00:00',15,NULL),
(18,'Sprite lon 330ml','8935000002009',2,1,10000,'lon',NULL,55,'2026-12-19 08:00:00',15,NULL),
(19,'Trà xanh C2 hương chanh 455ml','8935000002010',2,1,11000,'chai',NULL,65,'2026-12-19 08:00:00',15,NULL),
(20,'Nước bù khoáng Number 1','8935000002011',2,1,8000,'chai',NULL,55,'2026-12-19 08:00:00',15,NULL),
(21,'Lốc 6 chai nước tăng lực Sting hương dâu 500ml','8935000002012',2,1,12000,'chai',NULL,50,'2026-12-19 08:00:00',15,NULL),
(22,'Red Bull lon','8935000002013',2,1,12000,'lon',NULL,45,'2026-12-19 08:00:00',15,NULL),
(23,'Trà chanh Tea Plus Yuzu chai 1 lít','8935000002014',2,1,16000,'chai',NULL,50,'2026-12-19 08:00:00',15,NULL),
(24,'Lốc 4 hộp sữa lúa mạch có đường Milo 110ml','8935000002015',4,1,21000,'hộp',NULL,40,'2026-12-19 08:00:00',12,NULL),
(25,'Sữa tươi tiệt trùng có đường TH true MILK bịch 220ml','8935000002016',4,1,9700,'hộp',NULL,50,'2026-12-19 08:00:00',12,NULL),
(26,'Sữa dinh dưỡng có đường Vinamilk bịch 220ml','8935000002017',4,1,8400,'hộp',NULL,48,'2026-12-19 08:00:00',12,NULL),
(27,'Sữa đặc có đường Ông Thọ Đỏ tuýp 165g','8935000002018',4,1,20000,'lon',NULL,30,'2026-12-19 08:00:00',10,NULL),
(28,'Lốc 4 hộp sữa chua ăn ít đường Nutimilk 100g','8935000002019',4,1,27500,'hộp',NULL,45,'2026-12-19 08:00:00',12,NULL),
(29,'Lốc 5 chai sữa uống lên men Yakult 65ml','8935000002020',4,1,24000,'lốc',NULL,35,'2026-12-19 08:00:00',10,NULL),
(30,'Lốc 4 hộp sữa chua ít đường TH True Yogurt 100g','8935000002021',4,1,30500,'hộp',NULL,35,'2026-12-19 08:00:00',10,NULL),
(31,'Mì khoai tây Omachi tôm chua cay Thái ly 66g','8935000002022',5,1,11000,'gói',NULL,90,'2026-12-19 08:00:00',30,NULL),
(32,'Mì 3 Miền Tôm sú chua cay nam bộ gói 75g','8935000002023',5,1,5300,'gói',NULL,100,'2026-12-19 08:00:00',30,NULL),
(33,'Mì Kokomi tôm chua cay chanh ớt gói 75g','8935000002024',5,1,4700,'gói',NULL,95,'2026-12-19 08:00:00',30,NULL),
(34,'Mì Modern lẩu Thái tôm ly 67g','8935000002025',5,1,9100,'gói',NULL,80,'2026-12-19 08:00:00',30,NULL),
(35,'Phở bò Vifon gói 90g (có gói thịt thật)','8935000002026',5,1,18900,'gói',NULL,60,'2026-12-19 08:00:00',20,NULL),
(36,'Nước mắm Nam Ngư Phú Quốc đậm đặc 32 độ đạm chai 500ml','8935000002027',6,1,71000,'chai',NULL,35,'2026-12-19 08:00:00',10,NULL),
(37,'Nước tương Chinsu 500ml','8935000002028',6,1,24000,'chai',NULL,40,'2026-12-19 08:00:00',10,NULL),
(38,'Tương ớt Cholimex 270g','8935000002029',6,1,13700,'chai',NULL,42,'2026-12-19 08:00:00',10,NULL),
(39,'Tương ớt Chinsu 250g','8935000002030',6,1,18000,'chai',NULL,44,'2026-12-19 08:00:00',10,NULL),
(40,'Hạt nêm Knorr thịt thăn, xương ống, tủy gói 400g','8935000002031',6,1,39500,'gói',NULL,38,'2026-12-19 08:00:00',10,NULL),
(41,'Bột ngọt hạt lớn Ajinomoto gói 454g','8935000002032',6,1,37000,'gói',NULL,36,'2026-12-19 08:00:00',10,NULL),
(42,'Đường thiên nhiên Biên Hòa 1kg','8935000002033',6,1,38000,'gói',NULL,45,'2026-12-19 08:00:00',10,NULL),
(43,'Muối sấy I-ốt Sosal Group gói 1kg','8935000002034',6,1,8000,'gói',NULL,50,'2026-12-19 08:00:00',10,NULL),
(44,'Nước mắm cao đạm Liên Thành nhãn bạc 30 độ đạm chai 500ml','8935000002035',6,1,75000,'chai',NULL,25,'2026-12-19 08:00:00',8,NULL),
(45,'Ngũ cốc dinh dưỡng VinaCafé B_fast bịch 500g','8935000002036',7,1,70500,'gói',NULL,35,'2026-12-19 08:00:00',10,NULL),
(46,'Bột ngũ cốc ăn kiêng Việt Đài gói 525g','8935000002037',7,1,95000,'bịch',NULL,20,'2026-12-19 08:00:00',8,NULL),
(47,'Yến mạch nguyên chất Yumfood hũ 800g','8935000002038',7,1,139000,'hũ',NULL,18,'2026-12-19 08:00:00',8,NULL),
(48,'Bánh quy nhân kem vani Oreo gói 105g','8935000002039',8,1,26000,'gói',NULL,48,'2026-12-19 08:00:00',12,NULL),
(49,'Bánh chocopie Orion hộp 217.8g (6 cái)','8935000002040',8,1,28000,'hộp',NULL,30,'2026-12-19 08:00:00',10,NULL),
(50,'Bánh cracker vị rau AFC Dinh Dưỡng hộp 172g','8935000002041',8,1,31000,'hộp',NULL,32,'2026-12-19 08:00:00',10,NULL),
(51,'Kẹo mềm hương trái cây Alpenliebe 2Chew gói 84g','8935000002042',8,1,18900,'gói',NULL,50,'2026-12-19 08:00:00',12,NULL),
(52,'Kẹo ngậm không đường Mentos hương đào bạc hà hũ 17.5g','8935000002043',8,1,20000,'gói',NULL,55,'2026-12-19 08:00:00',12,NULL),
(53,'Trà Lipton Ice Tea chanh mật ong hộp 224g (16 gói x 12g)','8935000002044',9,1,39000,'hộp',NULL,35,'2026-12-19 08:00:00',10,NULL),
(54,'Trà Cozy hương đào hộp 50g (25 gói x 2g)','8935000002045',9,1,34500,'hộp',NULL,30,'2026-12-19 08:00:00',10,NULL),
(55,'Cà phê sữa G7 3 in 1 800g','8935000002046',9,1,177000,'hộp',NULL,30,'2026-12-19 08:00:00',10,NULL),
(56,'Cà phê sữa Highlands 235ml','8935000002047',9,1,15800,'lon',NULL,25,'2026-12-19 08:00:00',8,NULL),
(57,'Nước giặt OMO Matic Comfort cửa trước hương oải hương thư thái túi 2.1kg','8935000002048',10,1,115000,'túi',NULL,22,'2026-12-19 08:00:00',8,NULL),
(58,'Nước giặt Ariel chuyên gia cửa trước hương sen nhài túi 3.05kg','8935000002049',10,1,179000,'túi',NULL,20,'2026-12-19 08:00:00',8,NULL),
(59,'Nước rửa chén Sunlight khử mùi tanh matcha trà Nhật túi 1.9 lít','8935000002050',10,1,55000,'chai',NULL,35,'2026-12-19 08:00:00',10,NULL),
(60,'Nước xả vải Comfort hoa trắng tinh khôi túi 2.3 lít','8935000002051',10,1,159000,'chai',NULL,25,'2026-12-19 08:00:00',8,NULL),
(61,'Nước xả vải Gift hương nước hoa Dreamy túi 3.2kg','8935000002052',10,1,18000,'chai',NULL,20,'2026-12-19 08:00:00',8,NULL),
(62,'Nước rửa tay Lifebuoy bạc bảo vệ chai 450ml','8935000002053',11,1,74000,'chai',NULL,28,'2026-12-19 08:00:00',8,NULL),
(63,'Sữa tắm serum Dove Pro-Ceramide Radiance sáng da rạng rỡ hoa Sakura & muối hồng 500g','8935000002054',11,1,162000,'chai',NULL,24,'2026-12-19 08:00:00',8,NULL),
(64,'Dầu gội hương nước hoa Romano Classic tóc chắc khoẻ 180g','8935000002055',11,1,77500,'chai',NULL,20,'2026-12-19 08:00:00',8,NULL),
(65,'Kem đánh răng P/S trắng răng muối hồng và hoa cúc 230g','8935000002056',11,1,32000,'tuýp',NULL,45,'2026-12-19 08:00:00',10,NULL),
(66,'Kem đánh răng Colgate MaxFresh tinh chất than tre cho hơi thở thơm mát và làm trắng răng 225g tặng bàn chải đánh răng lông mềm','8935000002057',11,1,45000,'tuýp',NULL,40,'2026-12-19 08:00:00',10,NULL),
(67,'Dao cạo râu Gillette Vector 3','8935000002058',11,1,42000,'cái',NULL,15,'2026-12-19 08:00:00',5,NULL),
(68,'Nước xả cho bé Comfort với công thức riêng dịu nhẹ cho da nhạy cảm 10 góix20ml','8935000002059',11,1,21000,'gói',NULL,18,'2026-12-19 08:00:00',5,NULL),
(69,'Băng vệ sinh Diana Super Night 4 miếng','8935000002060',11,1,22500,'gói',NULL,30,'2026-12-19 08:00:00',8,NULL),
(70,'10 cuộn giấy vệ sinh Bless You À La Vie 2 lớp','8935000002061',12,1,99000,'cuộn',NULL,30,'2026-12-19 08:00:00',10,NULL),
(71,'K10 gói khăn giấy bỏ túi Pulppy 3 lớp 10 tờ','8935000002062',12,1,23000,'gói',NULL,40,'2026-12-19 08:00:00',10,NULL),
(72,'Vỉ 4 viên pin tiểu AAA Panasonic Alkaline LR03T/4BPKV (LR03T/4B-V)','8935000002063',13,1,63000,'vỉ',NULL,25,'2026-12-19 08:00:00',8,NULL),
(73,'Thịt đùi heo C.P','8935000002064',14,1,29400,'gói',NULL,20,'2026-12-19 08:00:00',8,NULL),
(74,'Ba chỉ bò Mỹ Hot pot An Gia Food gói 250g','8935000002065',14,1,125000,'gói',NULL,15,'2026-12-19 08:00:00',5,NULL),
(75,'Cá basa phi lê đông lạnh','8935000002066',14,1,33750,'gói',NULL,12,'2026-12-19 08:00:00',5,NULL);

INSERT INTO KHUYEN_MAI (MaKM,TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT) VALUES
(1,'Test noodle 10 percent, minimum VND 200000',2,10,200000,'2026-12-01','2026-12-31'),
(2,'Test invoice 5 percent, minimum VND 500000',1,5,500000,'2026-12-01','2026-12-31');
INSERT INTO CHI_TIET_KM_SAN_PHAM (FK_MaKM,FK_MaSP) VALUES (1,5);

INSERT INTO KHACH_HANG (MaKH,TenKH,SDT,DiemTichLuy,FK_MaHang) VALUES
(1,'Test Customer 01','0999000001',5152,1),
(2,'Test Customer 02','0999000002',225,1),
(3,'Test Customer 03','0999000003',6887,1),
(4,'Test Customer Silver','0999000004',15000,2),
(5,'Test Customer Gold','0999000005',45000,3);

-- Product 5 stock is 120 initial + 50 received - 10 sold = 160.
INSERT INTO NHAP_HANG (MaNhap,NgayNhap,FK_MaNV,FK_MaSP,SoLuong,HanSuDung,GhiChu) VALUES
(1,'2026-12-19 08:00:00',1,5,50,NULL,'Sample stock receipt for inventory testing');

INSERT INTO HOA_DON
(SoHD,NgayLap,FK_MaKH,FK_MaNV,FK_MaPhuongThuc,FK_MaTrangThaiHD,FK_MaKM,TongTienHang,TienGiamHoaDon,TongThanhToan) VALUES
(1,'2026-12-19 10:15:00',1,2,1,1,NULL,515250,0,515250),
(2,'2026-12-19 11:10:00',2,2,2,1,NULL,22500,0,22500),
(3,'2026-12-18 15:30:00',3,1,3,1,2,725000,36250,688750),
(4,'2026-12-18 16:00:00',NULL,1,1,2,NULL,24000,0,24000);
INSERT INTO CHI_TIET_HOA_DON (FK_SoHD,FK_MaSP,FK_MaKM,SoLuong,DonGia,TienGiam,ThanhTien) VALUES
(1,12,NULL,1,495000,0,495000),
(1,5,1,5,4500,2250,20250),
(2,5,NULL,5,4500,0,22500),
(3,1,NULL,5,145000,0,725000),
(4,2,NULL,2,12000,0,24000);
