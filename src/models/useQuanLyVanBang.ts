import { useState } from 'react';
import { message } from 'antd';
import { SoVanBang, QuyetDinh, TruongThongTin, VanBang } from '@/services/QuanLySoVanBang/typings';


export const useQuanLyVanBang = () => {
  const [danhSachSoVanBang, setDanhSachSoVanBang] = useState<SoVanBang[]>([]);
  const [danhSachQuyetDinh, setDanhSachQuyetDinh] = useState<QuyetDinh[]>([]);
  const [cauHinhTruong, setCauHinhTruong] = useState<TruongThongTin[]>([]);
  const [danhSachVanBang, setDanhSachVanBang] = useState<VanBang[]>([]);

  const themSoVanBang = (nam: number) => {
    if (danhSachSoVanBang.some(s => s.nam === nam)) {
      message.error(`Năm ${nam} đã có sổ văn bằng!`);
      return;
    }
    setDanhSachSoVanBang([...danhSachSoVanBang, { id: Date.now().toString(), nam, soVaoSoHienTai: 1 }]);
    message.success("Thêm sổ thành công!");
  };

  const themQuyetDinh = (qd: Omit<QuyetDinh, 'id' | 'tongLuotTraCuu'>) => {
    setDanhSachQuyetDinh([...danhSachQuyetDinh, { ...qd, id: Date.now().toString(), tongLuotTraCuu: 0 }]);
    message.success("Thêm quyết định thành công!");
  };

  const tangLuotTraCuu = (quyetDinhId: string) => {
    setDanhSachQuyetDinh(prev => prev.map(qd => 
      qd.id === quyetDinhId ? { ...qd, tongLuotTraCuu: qd.tongLuotTraCuu + 1 } : qd
    ));
  };

  const themTruongCauHinh = (truong: Omit<TruongThongTin, 'id'>) => {
    setCauHinhTruong([...cauHinhTruong, { ...truong, id: Date.now().toString() }]);
    message.success("Lưu cấu hình thành công!");
  };

  const xoaTruongCauHinh = (id: string) => {
    setCauHinhTruong(cauHinhTruong.filter(t => t.id !== id));
    message.success("Đã xóa trường thông tin!");
  };

  const themVanBang = (vbMoi: Omit<VanBang, 'id' | 'soVaoSo'>) => {
    const quyetDinh = danhSachQuyetDinh.find(qd => qd.id === vbMoi.quyetDinhId);
    if (!quyetDinh) {
      message.error("Không tìm thấy quyết định tốt nghiệp!");
      return;
    }

    const soVanBang = danhSachSoVanBang.find(s => s.id === quyetDinh.soVanBangId);
    if (!soVanBang) {
      message.error("Không tìm thấy sổ văn bằng tương ứng!");
      return;
    }

    const soVaoSoCapMoi = soVanBang.soVaoSoHienTai;

    setDanhSachSoVanBang(prev => prev.map(s => 
      s.id === soVanBang.id ? { ...s, soVaoSoHienTai: s.soVaoSoHienTai + 1 } : s
    ));

    setDanhSachVanBang([...danhSachVanBang, { ...vbMoi, id: Date.now().toString(), soVaoSo: soVaoSoCapMoi }]);
    message.success("Cấp văn bằng thành công!");
  };

  const suaTruongCauHinh = (id: string, dataMoi: Omit<TruongThongTin, 'id'>) => {
    setCauHinhTruong(prev => prev.map(truong => truong.id === id ? { ...truong, ...dataMoi } : truong));
    message.success("Cập nhật trường thông tin thành công!");
  };

  return {
    danhSachSoVanBang, themSoVanBang,
    danhSachQuyetDinh, themQuyetDinh, tangLuotTraCuu,
    cauHinhTruong, themTruongCauHinh, xoaTruongCauHinh, suaTruongCauHinh,
    danhSachVanBang, themVanBang
  };
};