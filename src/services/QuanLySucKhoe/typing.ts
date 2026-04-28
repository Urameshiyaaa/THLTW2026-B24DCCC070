import { LoaiBaiTap, TrangThaiBuoiTap, LoaiMucTieu, TrangThaiMucTieu, NhomCo, MucDoKho } from "./constant";

export interface BuoiTap {
  id: string;
  ngayTap: string;
  loaiBaiTap: LoaiBaiTap;
  thoiLuong: number;
  calo: number;
  ghiChu?: string;
  trangThai: TrangThaiBuoiTap;
}

export interface ChiSoSucKhoe {
  id: string;
  ngay: string;
  canNang: number;
  chieuCao: number;
  nhipTimLucNghi: number;
  gioNgu: number;
}

export interface MucTieu {
  id: string;
  tenMucTieu: string;
  loaiMucTieu: LoaiMucTieu;
  giaTriMucTieu: number;
  giaTriHienTai: number;
  deadline: string;
  trangThai: TrangThaiMucTieu;
}

export interface BaiTap {
  id: string;
  tenBaiTap: string;
  nhomCo: NhomCo;
  mucDoKho: MucDoKho;
  moTaNgan: string;
  caloTrungBinhGio: number;
  huongDanThucHien: string;
}
