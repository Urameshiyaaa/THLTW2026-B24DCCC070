export interface DiemDen {
  id: string;
  tenDiemDen: string;
  hinhAnh: string;
  loaiHinh: 'biển' | 'núi' | 'thành phố';
  moTa: string;
  thoiGianThamQuan: number;
  chiPhiAnUong: number;
  chiPhiLuuTru: number;
  chiPhiDiChuyen: number;
  danhGia: number;
}

export interface MucLichTrinh {
  idMuc: string;
  ngayThu: number;
  diemDen: DiemDen;
}