# Bách Hóa Xanh POS

## Chạy bản đơn giản trên GitHub Pages

GitHub Pages chỉ chạy giao diện tĩnh, không chạy Node.js server hoặc MySQL. Khi `assets/js/api-config.js` để URL trống, ứng dụng dùng `localStorage` của trình duyệt để lưu sản phẩm, tồn kho, khách hàng, hóa đơn và tài khoản nhân viên.

1. Đẩy nội dung nhánh `main` lên GitHub.
2. Trong repository, vào **Settings → Pages**.
3. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi lưu.
4. Chờ GitHub Pages triển khai và gửi link `https://<tên-tài-khoản>.github.io/posbhx/`.

Tài khoản demo: `quantri`, `quanly` hoặc `nhanvien`; mật khẩu `Bhx@123`. Tài khoản mới tạo được lưu kèm mật khẩu đã băm trên trình duyệt đang dùng. Dữ liệu không dùng chung với người khác và không tự đồng bộ giữa các máy/trình duyệt. Đây chỉ là chế độ demo; không dùng để bảo vệ dữ liệu thật vì xác thực chạy ở phía trình duyệt.

## Node.js API tùy chọn

Thư mục `server/` vẫn chứa API Node.js và yêu cầu MySQL. GitHub Pages không chạy API này. Chỉ cấu hình `assets/js/api-config.js` khi đã có một máy chủ Node.js và cơ sở dữ liệu truy cập được công khai; nếu không, giữ URL trống để dùng chế độ demo cục bộ.

Các lệnh `npm start`, `npm run db:schema`, và `npm run db:create-admin` chỉ dành cho máy chủ/API Node.js có cấu hình MySQL, không cần dùng để chạy GitHub Pages.

### Xét hạng thành viên theo quý

Sau mỗi thanh toán, hệ thống chỉ cộng điểm vào `KHACH_HANG.DiemTichLuy`, không cập nhật `FK_MaHang`. Thủ tục `sp_xet_hang_thanh_vien` được MySQL Event Scheduler gọi tự động lúc 00:00 ngày đầu quý (bắt đầu từ 01/01/2027, múi giờ `+07:00`), dựa trên tổng điểm hiện có; hạng đó có hiệu lực từ đầu quý mới. Ngưỡng hiện tại: Chưa có hạng 0, Bạc 10.000, Vàng 30.000 điểm.

Để bật lịch trên MySQL, quản trị viên chạy `SET GLOBAL event_scheduler = ON;` và cấu hình `event_scheduler=ON` trong `my.ini` để duy trì sau khi khởi động lại. Tài khoản import cần quyền tạo procedure và event. Trong bộ test, cả 10 khách hàng bắt đầu ở hạng 1 dù đã có trên 30.000 điểm. Thanh toán thêm cho một khách hàng để kiểm tra điểm tăng nhưng hạng vẫn là 1; sau đó chỉ trong `bhx_pos_test`, chạy `CALL sp_xet_hang_thanh_vien();` để xác nhận hạng được xét thành 3. Không gọi thủ tục thủ công trên dữ liệu thật ngoài kỳ xét hạng.

Chế độ GitHub Pages chỉ lưu dữ liệu demo trong trình duyệt, không chạy MySQL Event Scheduler; muốn tự động xét hạng cần chạy API với MySQL.

## Cơ sở dữ liệu kiểm thử

File [`database_test_bundle.sql`](./database_test_bundle.sql) là gói kiểm thử một file, lấy catalog từ web và dữ liệu giao dịch trong `assets/js/static-demo-data.js`: 75 sản phẩm (74 đang bán và 1 ngừng bán), có ảnh nhúng từ `assets/images` theo mã vạch; 10 khách hàng, 75 phiếu nhập fixture để đối chiếu tồn kho, 335 hóa đơn đã thanh toán cùng 1 hóa đơn đã hủy để kiểm thử báo cáo, tổng cộng 1.008 dòng chi tiết. Bộ dữ liệu bao phủ đủ bốn trạng thái nhân viên và có dữ liệu điểm để kiểm tra xét hạng theo quý. Các thay đổi của `migrate_product_promotions.sql`, `migrate_role_navigation_permissions.sql` và lịch xét hạng thành viên đã được phản ánh trong gói này. File tạo database riêng `bhx_pos_test`, không xóa database hiện có; chỉ nhập một lần vào database kiểm thử trống, không nhập vào database thật `bhx_pos`.

Ảnh được nhúng dưới dạng Base64 trong SQL nên file lớn hơn 10 MB; nếu phpMyAdmin từ chối tải lên do giới hạn kích thước, tăng `upload_max_filesize`/`post_max_size` của PHP hoặc nhập bằng MySQL CLI. Tài khoản kiểm thử: `quantri`, `quanly`, `nhanvien`, `thuviec`, `tamnghi`, `nghiviec`; mật khẩu chung `Bhx@123`. Tài khoản thử việc có thể đăng nhập; tài khoản tạm nghỉ và nghỉ việc bị từ chối đăng nhập. Không dùng các tài khoản mẫu cho môi trường thật.

### Ràng buộc và ca kiểm thử

Schema đặt `NOT NULL`, `UNIQUE`, khóa ngoại và `CHECK` để chặn dữ liệu không hợp lệ ngay tại MySQL. Các điều kiện nghiệp vụ liên quan nhiều bảng hoặc mật khẩu đầu vào vẫn do API kiểm tra trong giao dịch.

| Trường hợp | Quy tắc cần kiểm thử | Nơi kiểm tra |
| --- | --- | --- |
| Nhân viên/khách hàng: họ tên | 2–100 ký tự sau khi bỏ khoảng trắng đầu/cuối | API và `CHECK` |
| Nhân viên/khách hàng: số điện thoại | Đúng 10 chữ số, đầu số 03/05/07/08/09; không trùng trong cùng bảng | API, `CHECK`, `UNIQUE` |
| Tài khoản: tên đăng nhập | 4–50 ký tự, chỉ chữ ASCII, số, `_`; không trùng (không phân biệt hoa/thường theo collation) | API, `CHECK`, `UNIQUE` |
| Tài khoản: mật khẩu | Khi tạo: 6–50 ký tự, không có khoảng trắng; sửa để trống thì giữ mật khẩu cũ. DB chỉ lưu chuỗi bcrypt, không lưu mật khẩu thô | API; `CHECK` xác nhận định dạng bcrypt |
| Nhân viên: trạng thái | 1 Đang làm việc, 2 Thử việc, 3 Tạm nghỉ, 4 Đã nghỉ việc. Hồ sơ/tài khoản vẫn giữ; trạng thái 1–2 đăng nhập được, 3–4 không đăng nhập được | Khóa ngoại/`CHECK`; API đăng nhập |
| Sản phẩm | Tên 1–200 ký tự; mã vạch 13 chữ số và duy nhất; giá 0–999.999.999; đơn vị 1–20; tồn không âm; tồn tối thiểu 0–99.999 | API, `CHECK`, `UNIQUE`, khóa ngoại |
| Sản phẩm: trạng thái bán | `1` Đang bán; `2` Ngừng bán. Sản phẩm ngừng bán được làm tối trên POS và không thể thêm/thanh toán; dữ liệu hóa đơn cũ vẫn được giữ | Bảng `TRANG_THAI_SP`, khóa ngoại/`CHECK`, API checkout |
| Nhập hàng | Số lượng nguyên 1–99.999; nhân viên và sản phẩm phải tồn tại | API, `CHECK`, khóa ngoại |
| Khuyến mãi | Phần trăm >0 và ≤100; ngày bắt đầu ≤ ngày kết thúc; loại hóa đơn bắt buộc ngưỡng >0; loại sản phẩm cho phép ngưỡng NULL/0; loại sản phẩm phải chọn ít nhất một sản phẩm | API, `CHECK`, khóa ngoại; yêu cầu chọn sản phẩm do API kiểm tra |
| Hóa đơn/chi tiết | Số lượng >0; tiền giảm nằm trong tiền hàng; thành tiền = số lượng × đơn giá − giảm; tổng thanh toán = tổng tiền hàng − giảm hóa đơn | `CHECK`, khóa ngoại, khóa chính ghép |

Ca âm tiêu biểu để chạy: số điện thoại `0412345678`, số điện thoại trùng trong cùng bảng, tên đăng nhập `nv-01` hoặc trùng khác hoa/thường, mật khẩu ngắn hơn 6 ký tự/có khoảng trắng, trạng thái nhân viên ngoài 1–4, mã vạch không đủ 13 số, tồn kho âm, phần trăm giảm bằng 0 hoặc 101, ngày kết thúc trước ngày bắt đầu, khuyến mãi hóa đơn có ngưỡng 0, và hóa đơn có tổng tiền không khớp chi tiết. Các giá trị này phải bị API hoặc ràng buộc SQL tương ứng từ chối.

`SAN_PHAM.HanSuDung` và `NHAP_HANG.HanSuDung` được phép `NULL` vì biểu mẫu không bắt buộc; dữ liệu nguồn không cung cấp ngày hết hạn cụ thể. Ảnh có dữ liệu thật đều được nhúng vào `SAN_PHAM.HinhAnh` kèm MIME type hợp lệ.

Trong bundle kiểm thử, 75 sản phẩm và 75 phiếu nhập có ngày HSD giả lập khớp nhau để hiển thị/kiểm thử giao diện. Đây không phải hạn thật từ nhà cung cấp; sản phẩm 8 và 9 có ngày HSD 25/12 và 24/12/2026 để thử chặn hàng hết hạn tại thời điểm test 26/12/2026. Không dùng các ngày này cho dữ liệu thật.

Để kiểm tra báo cáo, chạy các truy vấn chỉ đọc dưới đây sau khi import. Hệ thống **không tạo bảng báo cáo**: API truy vấn trực tiếp `HOA_DON`, trả dữ liệu tổng quan, theo phương thức thanh toán và theo ngày cho thẻ số liệu/biểu đồ trên giao diện. Chỉ hóa đơn có trạng thái `1` (Đã thanh toán) được tính; hóa đơn `392` trạng thái `2` là dữ liệu kiểm thử để xác nhận bị loại khỏi báo cáo.

Kết quả mong đợi cho khoảng `2026-12-13` đến `2026-12-19`: **335 hóa đơn, doanh thu 78.080.620 đồng**. Hóa đơn đã hủy không được cộng vào hai chỉ số này.

```sql
-- Tổng quan theo khoảng ngày
SELECT COUNT(*) AS invoiceCount, COALESCE(SUM(TongThanhToan), 0) AS revenue
FROM HOA_DON
WHERE FK_MaTrangThaiHD = 1
  AND DATE(NgayLap) BETWEEN '2026-12-13' AND '2026-12-19';

-- Doanh thu theo phương thức thanh toán
SELECT p.TenPhuongThuc, COUNT(*) AS invoiceCount,
       COALESCE(SUM(h.TongThanhToan), 0) AS revenue
FROM HOA_DON h
JOIN PHUONG_THUC_THANH_TOAN p ON p.MaPhuongThuc = h.FK_MaPhuongThuc
WHERE h.FK_MaTrangThaiHD = 1
  AND DATE(h.NgayLap) BETWEEN '2026-12-13' AND '2026-12-19'
GROUP BY p.MaPhuongThuc, p.TenPhuongThuc
ORDER BY p.MaPhuongThuc;

-- Doanh thu theo ngày
SELECT DATE(NgayLap) AS reportDate, COUNT(*) AS invoiceCount,
       COALESCE(SUM(TongThanhToan), 0) AS revenue
FROM HOA_DON
WHERE FK_MaTrangThaiHD = 1
  AND DATE(NgayLap) BETWEEN '2026-12-13' AND '2026-12-19'
GROUP BY DATE(NgayLap)
ORDER BY DATE(NgayLap);
```

SQL có stored procedure và event để xét hạng thành viên theo quý; không có trigger hoặc view. Các file SQL không tạo bảng báo cáo: logic tổng hợp báo cáo vẫn được API xử lý. Bộ truy vấn trên giúp đối chiếu trực tiếp dữ liệu nguồn với kết quả API/giao diện.

`database.sql` vẫn là schema khởi tạo database mới cho ứng dụng. Không dùng nó để ghi đè database đang chạy. Khi nâng cấp database cũ để dùng khuyến mãi theo từng sản phẩm, sao lưu database rồi chạy `migrate_product_promotions.sql`; các liên kết khuyến mãi-danh mục cũ được giữ lại nhưng ứng dụng không còn sử dụng. Mở sửa từng khuyến mãi sản phẩm trong giao diện và chọn lại sản phẩm cụ thể.

Khuyến mãi theo sản phẩm có thể đặt giá trị tối thiểu bằng 0 trở lên. Ngưỡng được tính trên tổng tiền hàng trước khi giảm của các sản phẩm được chọn cho chương trình; khi đạt ngưỡng, khuyến mãi tự áp dụng cho các sản phẩm đó.

Với database hiện có, sao lưu rồi chạy `migrate_customer_tiers_quarterly.sql` để cài lịch xét hạng; quản trị viên cũng cần bật Event Scheduler. Để lưới phân quyền điều khiển thanh điều hướng và thêm quyền Khách hàng cho các nhóm, chạy `migrate_role_navigation_permissions.sql`.
