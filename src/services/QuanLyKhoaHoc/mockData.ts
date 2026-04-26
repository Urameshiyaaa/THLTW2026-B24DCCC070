import { KhoaHoc } from './typings';
import { TrangThai } from './constant';

export const listGiangVien = ['Umi Asanagi', 'Yuu Amami', 'Maki Maehara', 'Rika Tachibana'];
export const mockData: KhoaHoc[] = [
    { id: 1, tenKhoaHoc: 'Project Sekai', giangVien: 'Umi Asanagi', soLuongHocVien: 120, trangThai: TrangThai.DANG_MO, moTa: '<p>Không có</p>' },
    { id: 2, tenKhoaHoc: 'Thực hành lập trình web', giangVien: 'Yuu Amami', soLuongHocVien: 50, trangThai: TrangThai.DANG_MO, moTa: '<p>Không có</p>' },
    { id: 3, tenKhoaHoc: 'An toàn bảo mật hệ thống thông tin', giangVien: 'Maki Maehara', soLuongHocVien: 0, trangThai: TrangThai.TAM_DUNG, moTa: '<p>Dev</p>' },
    { id: 4, tenKhoaHoc: 'Học phần doanh nghiệp 1', giangVien: 'Rika Tachibana', soLuongHocVien: 200, trangThai: TrangThai.DA_KET_THUC, moTa: '<p>Test</p>' },
];
