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
