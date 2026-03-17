export type MucDoKho = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface KhoiKienThuc {
  id: string;
  tenKhoi: string; 
}

export interface MonHoc {
  id: string;
  maMon: string;
  tenMon: string;
  soTinChi: number;
}

export interface CauHoi {
  id: string;
  maCauHoi: string;
  idMonHoc: string;
  idKhoiKienThuc: string;
  mucDo: MucDoKho;
  noiDung: string;
}

export interface DieuKienDeThi {
  idKhoiKienThuc: string;
  mucDo: MucDoKho;
  soLuong: number;
}

export interface CauTrucDe {
  id: string;
  tenCauTruc: string;
  idMonHoc: string;
  danhSachDieuKien: DieuKienDeThi[];
}

export interface DeThi {
  id: string;
  tenDeThi: string;
  idCauTruc: string;
  danhSachCauHoi: CauHoi[];
}