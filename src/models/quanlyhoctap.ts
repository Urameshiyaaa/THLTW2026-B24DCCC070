import { useState, useEffect } from 'react';
import { MonHoc, BuoiHoc, MucTieu } from '@/services/QuanLyHocTap/typings';



const MonHocDefault: MonHoc[] = [
  { id: '1', tenMon: 'Toán' },
  { id: '2', tenMon: 'Văn' },
  { id: '3', tenMon: 'Anh' },
  { id: '4', tenMon: 'Khoa học' },
  { id: '5', tenMon: 'Công nghệ' },
];

export default () => {
  const [danhSachMonHoc, setDanhSachMonHoc] = useState<MonHoc[]>(() => {
    const data = localStorage.getItem('monHoc');
    return data ? JSON.parse(data) : MonHocDefault;
  });

  const [danhSachBuoiHoc, setDanhSachBuoiHoc] = useState<BuoiHoc[]>(() => {
    const data = localStorage.getItem('buoiHoc');
    return data ? JSON.parse(data) : [];
  });

  const [danhSachMucTieu, setDanhSachMucTieu] = useState<MucTieu[]>(() => {
    const data = localStorage.getItem('mucTieu');
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem('monHoc', JSON.stringify(danhSachMonHoc));
  }, [danhSachMonHoc]);

  useEffect(() => {
    localStorage.setItem('buoiHoc', JSON.stringify(danhSachBuoiHoc));
  }, [danhSachBuoiHoc]);

  useEffect(() => {
    localStorage.setItem('mucTieu', JSON.stringify(danhSachMucTieu));
  }, [danhSachMucTieu]);

  return {
    danhSachMonHoc,
    setDanhSachMonHoc,
    danhSachBuoiHoc,
    setDanhSachBuoiHoc,
    danhSachMucTieu,
    setDanhSachMucTieu,
  };
};