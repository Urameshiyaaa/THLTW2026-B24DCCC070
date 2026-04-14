export type TrangThai = 'DANG_CHOI' | 'THANG' | 'THUA';

export interface LuotDoan {
  soDuDoan: number;
  ketQua: string;
  trangThai: 'thap' | 'cao' | 'dung';
}