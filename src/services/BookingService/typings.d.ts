export interface DichVu {
  maDichVu: string;
  tenDichVu: string;
  giaTien: number;
  thoiGianThucHien: number;
}

export interface NhanVien {
  maNhanVien: string;
  tenNhanVien: string;
  gioiHanKhachHang: number; 
  lichLamViec: string; 
  diemDanhGiaTrungBinh: number;
}

export interface LichHen {
  maLichHen: string;
  tenKhachHang: string;
  maDichVu: string;
  maNhanVien: string;
  ngayGio: string;
  trangThai: 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';
}

export interface DanhGia {
  maDanhGia: string;
  maLichHen: string;
  maNhanVien: string;
  diem: number;
  nhanXet: string;
  phanHoiCuaNhanVien?: string;
}