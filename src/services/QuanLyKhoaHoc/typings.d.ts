import { TrangThai } from "./constant";

export interface KhoaHoc {
    id: number;
    tenKhoaHoc: string;
    giangVien: string;
    soLuongHocVien: number;
    trangThai: TrangThai;
    moTa: string;
}
