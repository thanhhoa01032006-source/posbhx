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

## Cơ sở dữ liệu kiểm thử

File [`database_test_bundle.sql`](./database_test_bundle.sql) là gói kiểm thử một file, lấy dữ liệu từ catalog web và dữ liệu demo trong `assets/js/static-demo-data.js`: 75 sản phẩm, 10 khách hàng, 75 phiếu nhập mẫu để đối chiếu tồn kho, 335 hóa đơn và 1.007 dòng chi tiết trong 7 ngày. Các thay đổi của `migrate_product_promotions.sql` và `migrate_role_navigation_permissions.sql` đã được phản ánh trong gói này. File tạo database riêng `bhx_pos_test`, không xóa database hiện có; chỉ nhập một lần vào database kiểm thử trống, không nhập vào database thật `bhx_pos`.

Trong phpMyAdmin, mở tab **Import**, chọn `database_test_bundle.sql` rồi nhấn **Import**. Tài khoản kiểm thử: `quantri`, `quanly`, `nhanvien`; mật khẩu chung `Bhx@123`. Không dùng các tài khoản mẫu cho môi trường thật.

Các file SQL hiện chưa định nghĩa stored procedure, trigger hoặc view; gói kiểm thử này bao gồm schema, ràng buộc và dữ liệu mẫu để kiểm tra. Logic nghiệp vụ hiện được xử lý ở API.

`database.sql` vẫn là schema khởi tạo database mới cho ứng dụng. Không dùng nó để ghi đè database đang chạy. Khi nâng cấp database cũ để dùng khuyến mãi theo từng sản phẩm, sao lưu database rồi chạy `migrate_product_promotions.sql`; các liên kết khuyến mãi-danh mục cũ được giữ lại nhưng ứng dụng không còn sử dụng. Mở sửa từng khuyến mãi sản phẩm trong giao diện và chọn lại sản phẩm cụ thể.

Khuyến mãi theo sản phẩm có thể đặt giá trị tối thiểu bằng 0 trở lên. Ngưỡng được tính trên tổng tiền hàng trước khi giảm của các sản phẩm được chọn cho chương trình; khi đạt ngưỡng, khuyến mãi tự áp dụng cho các sản phẩm đó.

Để lưới phân quyền điều khiển thanh điều hướng và thêm quyền Khách hàng cho các nhóm trong database hiện có, sao lưu database rồi chạy `migrate_role_navigation_permissions.sql`.
