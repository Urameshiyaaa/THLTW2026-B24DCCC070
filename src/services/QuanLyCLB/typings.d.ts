export interface CauLacBo {
  id: string;
  anhDaiDien: string;
  tenCLB: string;
  ngayThanhLap: string;
  moTa: string;
  chuNhiem: string;
  hoatDong: boolean;
}

export interface DonDangKy {
  id: string;
  hoTen: string;
  email: string;
  sdt: string;
  gioiTinh: 'Nam' | 'Nữ' | 'Khác';
  diaChi: string;
  soTruong: string;
  idCLB: string;
  lyDoDangKy: string;
  trangThai: 'Pending' | 'Approved' | 'Rejected';
  ghiChu: string;
}

export interface LichSuThaoTac {
  id: string;
  noiDung: string;
  thoiGian: string;
}