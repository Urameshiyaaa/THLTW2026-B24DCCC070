import { KhoiKienThuc, MonHoc, CauHoi } from '@/services/QuanLyNganHangCauHoiTuLuan/typings';

export const danhSachKhoiKienThuc: KhoiKienThuc[] = [
  { id: 'k1', tenKhoi: 'Tổng quan' },
  { id: 'k2', tenKhoi: 'Chuyên sâu' },
];

export const danhSachMonHoc: MonHoc[] = [
  { id: 'm1', maMon: 'IT001', tenMon: 'Anime', soTinChi: 3 },
  { id: 'm2', maMon: 'IT002', tenMon: 'Thực hành Lập trình Web', soTinChi: 3 },
];

export const danhSachCauHoiMau: CauHoi[] = [
  { id: 'c1', maCauHoi: 'Q01', idMonHoc: 'm1', idKhoiKienThuc: 'k1', mucDo: 'Dễ', noiDung: 'Những điều bạn biết về Anime?' },
  { id: 'c2', maCauHoi: 'Q02', idMonHoc: 'm1', idKhoiKienThuc: 'k2', mucDo: 'Khó', noiDung: 'Sự khác nhau giữa anime, manga, light novel?' },
  { id: 'c3', maCauHoi: 'Q03', idMonHoc: 'm2', idKhoiKienThuc: 'k1', mucDo: 'Trung bình', noiDung: 'UmiJs và NextJs?' },
  { id: 'c4', maCauHoi: 'Q04', idMonHoc: 'm2', idKhoiKienThuc: 'k2', mucDo: 'Khó', noiDung: 'Giải thích cơ chế SSR.' },
];