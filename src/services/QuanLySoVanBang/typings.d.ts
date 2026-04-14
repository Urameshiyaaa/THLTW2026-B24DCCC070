export interface SoVanBang {
  id: string;
  nam: number;
  soVaoSoHienTai: number;
}

export interface QuyetDinh {
  id: string;
  soQD: string;
  ngayBanHanh: string; 
  trichYeu: string;
  soVanBangId: string;
  tongLuotTraCuu: number;
}

export type dataTypes = 'String' | 'Number' | 'Date';

export interface TruongThongTin {
  id: string;
  tenTruong: string;
  kieuDuLieu: dataTypes;
}

export interface VanBang {
  id: string;
  quyetDinhId: string;
  soVaoSo: number;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: string; 
  thongTinThem: Record<string, any>;
}