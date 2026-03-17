import { KhoiKienThuc, MonHoc, CauHoi } from '@/services/QuanLyNganHangCauHoiTuLuan/typings';
import { DichVu, NhanVien, LichHen, DanhGia } from '@/services/BookingService/typings';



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


export const ListDichVu: DichVu[] = [
  { maDichVu: 'DV01', tenDichVu: 'Cosplay', giaTien: 100000, thoiGianThucHien: 30 },
  { maDichVu: 'DV02', tenDichVu: 'Maid coffee', giaTien: 200000, thoiGianThucHien: 60 },
];
export const ListNhanVien: NhanVien[] = [
  { maNhanVien: 'NV01', tenNhanVien: 'Tester', gioiHanKhachHang: 10, lichLamViec: '8h-20h T2-T6', diemDanhGiaTrungBinh: 4.5 },
  { maNhanVien: 'NV02', tenNhanVien: 'User', gioiHanKhachHang: 5, lichLamViec: '10h-20h T7-CN', diemDanhGiaTrungBinh: 4.8 },
];
export const ListLichHen: LichHen[] = [
  { maLichHen: 'LH01', tenKhachHang: 'Admin', maDichVu: 'DV01', maNhanVien: 'NV01', ngayGio: '2023-10-25T10:00:00', trangThai: 'Chờ duyệt' },
];
export const ListDanhGia: DanhGia[] = [
  { maDanhGia: 'DG01', maLichHen: 'LH01', maNhanVien: 'NV01', diem: 5, nhanXet: 'Dịch vụ rất dảk', phanHoiCuaNhanVien: 'Arigatou!' }
];