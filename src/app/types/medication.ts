export interface ThuocItem {
  stt: number;
  tenThuoc: string;
  hamLuong: string;
  donViTinh: string;
  lo: string;
  hanDung: string;
  soLuong: number;
  duongDung: string;
  cachDung: string;
}

export interface PhieuPhatThuoc {
  ngay: string;
  bacSi: {
    hocHamHocVi: string;
    hoTen: string;
  };
  khoa: string;
  dsThuoc: ThuocItem[];
  ghiChu?: string;
}
