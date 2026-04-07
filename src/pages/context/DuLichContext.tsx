import { createContext, useState, useContext, ReactNode } from 'react';
import { DiemDen, MucLichTrinh } from '@/services/KeHoachDuLich/typings';


const duLieuDiemDenMau: DiemDen[] = [
  { id: '1', tenDiemDen: 'Tokyo', hinhAnh: 'https://res.cloudinary.com/aenetworks/image/upload/c_fill,w_1200,h_630,g_auto/dpr_auto/f_auto/q_auto:eco/v1/gettyimages-1390815938', loaiHinh: 'biển', moTa: 'Thủ đô của Nhật Bản', thoiGianThamQuan: 4, chiPhiAnUong: 500000, chiPhiLuuTru: 1000000, chiPhiDiChuyen: 300000, danhGia: 5 },
  { id: '2', tenDiemDen: 'Shinjuku', hinhAnh: 'https://cdn.cheapoguides.com/wp-content/uploads/sites/2/2019/08/W2A4541-1024x600.jpg', loaiHinh: 'núi', moTa: 'Cái nôi của lời nguyền', thoiGianThamQuan: 6, chiPhiAnUong: 400000, chiPhiLuuTru: 800000, chiPhiDiChuyen: 200000, danhGia: 4.5 },
  { id: '3', tenDiemDen: 'Shibuya', hinhAnh: 'https://article-image.travel.navitime.jp/img/NTJtrv0003-en/NTJtrv0003_en_main.jpg', loaiHinh: 'thành phố', moTa: 'Trung tâm thương mại', thoiGianThamQuan: 5, chiPhiAnUong: 600000, chiPhiLuuTru: 1200000, chiPhiDiChuyen: 150000, danhGia: 4.8 },
];

interface AppContextType {
  danhSachDiemDen: DiemDen[];
  setDanhSachDiemDen: (data: DiemDen[]) => void;
  lichTrinhDuLien: MucLichTrinh[];
  setLichTrinhDuLien: (data: MucLichTrinh[]) => void;
  nganSachTong: number;
  setNganSachTong: (val: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [danhSachDiemDen, setDanhSachDiemDen] = useState<DiemDen[]>(duLieuDiemDenMau);
  const [lichTrinhDuLien, setLichTrinhDuLien] = useState<MucLichTrinh[]>([]);
  const [nganSachTong, setNganSachTong] = useState<number>(5000000);

  return (
    <AppContext.Provider value={{ danhSachDiemDen, setDanhSachDiemDen, lichTrinhDuLien, setLichTrinhDuLien, nganSachTong, setNganSachTong }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext phải được bọc trong AppProvider');
  return context;
};