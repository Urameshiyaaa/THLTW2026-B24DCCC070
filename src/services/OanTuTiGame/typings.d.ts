export type LuaChon = 'KEO' | 'BUA' | 'BAO';
export type KetQua = 'THANG' | 'THUA' | 'HOA';

export interface ThongTinVanDau {
  idVan: number;
  userChon: LuaChon;
  npcChon: LuaChon;
  ketQua: KetQua;
}