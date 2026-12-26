USE bhx_pos;
SET time_zone = '+07:00';

DROP EVENT IF EXISTS ev_xet_hang_thanh_vien_quy;
DROP PROCEDURE IF EXISTS sp_xet_hang_thanh_vien;

CREATE PROCEDURE sp_xet_hang_thanh_vien()
UPDATE KHACH_HANG kh
SET FK_MaHang=(
  SELECT hang.MaHang
  FROM HANG_THANH_VIEN hang
  WHERE hang.DiemToiThieu<=kh.DiemTichLuy
  ORDER BY hang.DiemToiThieu DESC
  LIMIT 1
);

CREATE EVENT ev_xet_hang_thanh_vien_quy
ON SCHEDULE EVERY 1 QUARTER
STARTS '2027-01-01 00:00:00'
ON COMPLETION PRESERVE ENABLE
DO CALL sp_xet_hang_thanh_vien();
