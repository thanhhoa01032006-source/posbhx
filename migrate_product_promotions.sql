-- Add product-level promotion targets to an existing BHX database.
-- Existing category links are intentionally left untouched and are no longer used.
-- Reopen each product promotion in the application and choose its exact products.
CREATE TABLE IF NOT EXISTS CHI_TIET_KM_SAN_PHAM (
  FK_MaKM INT NOT NULL,
  FK_MaSP INT NOT NULL,
  PRIMARY KEY (FK_MaKM, FK_MaSP),
  FOREIGN KEY (FK_MaKM) REFERENCES KHUYEN_MAI(MaKM),
  FOREIGN KEY (FK_MaSP) REFERENCES SAN_PHAM(MaSP)
) ENGINE=InnoDB;
