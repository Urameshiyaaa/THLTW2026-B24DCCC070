export interface MonHoc {
  id: string;
  tenMon: string;
}

export interface BuoiHoc {
  id: string;
  idMonHoc: string;
  thoiGian: string; 
  thoiLuong: number;
  noiDung: string;
  ghiChu?: string;
}

export interface MucTieu {
  id: string;
  thangNam: string;
  idMonHoc?: string;
  thoiLuongMucTieu: number;
}