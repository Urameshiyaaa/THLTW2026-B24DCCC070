import { useState } from 'react';
import { Layout, Tabs } from 'antd';
import QuanLyCauLacBo from './QuanLyCLB';
import QuanLyDonDangKy from './QuanLyDonDangKy';
import ThaoTacDonDangKy from './DonDangKy';
import BaoCaoThongKe from './BaoCaoThongKe';
import { CauLacBo, DonDangKy } from '@/services/QuanLyCLB/typings';



const { Content } = Layout;
const duLieuMauCLB: CauLacBo[] = [
  { id: '1', anhDaiDien: 'https://via.placeholder.com/40', tenCLB: 'CLB Street Workout PTIT', ngayThanhLap: '2020-07-18', moTa: 'Calisthenics', chuNhiem: 'Phạm Minh Đức', hoatDong: true },
  { id: '2', anhDaiDien: 'https://via.placeholder.com/40', tenCLB: 'CLB Văn hóa nghệ thuật PTIT', ngayThanhLap: '2024-01-10', moTa: 'Nghệ thuật', chuNhiem: 'Umi Asanagi', hoatDong: true },
];

const duLieuMauDon: DonDangKy[] = [
  { id: 'd1', hoTen: 'Umi Asanagi', email: 'umi@gmail.com', sdt: '0987654321', gioiTinh: 'Nữ', diaChi: 'Hà Nội', soTruong: 'Mọi thứ', idCLB: '2', lyDoDangKy: 'Thích anime, manga, light novel', trangThai: 'Approved', ghiChu: '' },
  { id: 'd2', hoTen: 'Yuu Amami', email: 'yuu@gmail.com', sdt: '0123456789', gioiTinh: 'Nữ', diaChi: 'Nam Định', soTruong: 'Tsundere', idCLB: '1', lyDoDangKy: 'Tập Calisthenics', trangThai: 'Pending', ghiChu: '' },
];

const HeThongQuanLy = () => {
  const [danhSachCLB, setDanhSachCLB] = useState<CauLacBo[]>(duLieuMauCLB);
  const [danhSachDon, setDanhSachDon] = useState<DonDangKy[]>(duLieuMauDon);

  return (
    <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '20px 50px' }}>

            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Hệ Thống Quản Lý CLB Sinh Viên</h1>

            <Tabs defaultActiveKey="1">

                <Tabs.TabPane tab="Báo Cáo Thống Kê" key="1">
                    <BaoCaoThongKe 
                        danhSachDon={danhSachDon} 
                        danhSachCLB={danhSachCLB} 
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="Quản Lý CLB" key="2">
                    <QuanLyCauLacBo 
                        danhSachCLB={danhSachCLB} 
                        setDanhSachCLB={setDanhSachCLB} 
                        danhSachDon={danhSachDon}
                        setDanhSachDon={setDanhSachDon}
                    />
                </Tabs.TabPane>
                
                <Tabs.TabPane tab="Duyệt Đơn" key="3">
                    <QuanLyDonDangKy danhSachDon={danhSachDon} setDanhSachDon={setDanhSachDon} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="Đăng ký tham gia CLB (Users)" key="4">
                    <ThaoTacDonDangKy danhSachDon={danhSachDon} setDanhSachDon={setDanhSachDon} />
                </Tabs.TabPane>
                
            </Tabs>
            
        </Content>
    </Layout>
  );
}

export default HeThongQuanLy;