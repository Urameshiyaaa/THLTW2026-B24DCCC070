import { useState, useMemo } from 'react';
import { Card, Row, Col, Typography, Select, Button, Space, message, Rate } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useAppContext } from '../context/DuLichContext';
import { DiemDen } from '@/services/KeHoachDuLich/typings';


const { Meta } = Card;
const { Title, Text } = Typography;
const { Option } = Select;

const KhamPhaDiemDen = () => {
    const { danhSachDiemDen, lichTrinhDuLien, setLichTrinhDuLien } = useAppContext();
    const [loaiHinhLoc, setLoaiHinhLoc] = useState<string>('tất cả');
    const [tieuChiSapXep, setTieuChiSapXep] = useState<string>('mặc định');

    const danhSachHienThi = useMemo(() => {
        let ketQua = [...danhSachDiemDen];

        if (loaiHinhLoc !== 'tất cả') {
            ketQua = ketQua.filter(diem => diem.loaiHinh === loaiHinhLoc);
        }
        if (tieuChiSapXep === 'gia_thap_den_cao') {
            ketQua.sort((a, b) => (a.chiPhiAnUong + a.chiPhiDiChuyen + a.chiPhiLuuTru) - (b.chiPhiAnUong + b.chiPhiDiChuyen + b.chiPhiLuuTru));
        } 
        else if (tieuChiSapXep === 'gia_cao_den_thap') {
            ketQua.sort((a, b) => (b.chiPhiAnUong + b.chiPhiDiChuyen + b.chiPhiLuuTru) - (a.chiPhiAnUong + a.chiPhiDiChuyen + a.chiPhiLuuTru));
        } 
        else if (tieuChiSapXep === 'danh_gia_cao') {
            ketQua.sort((a, b) => b.danhGia - a.danhGia);
        }

        return ketQua;
    }, [danhSachDiemDen, loaiHinhLoc, tieuChiSapXep]);

    const themVaoLichTrinh = (diemDen: DiemDen) => {
        const ngayLonNhat = lichTrinhDuLien.reduce((max, muc) => Math.max(max, muc.ngayThu), 1);
        
        const mucXinThem = {
            idMuc: Date.now().toString() + Math.random().toString(),
            ngayThu: lichTrinhDuLien.length === 0 ? 1 : ngayLonNhat,
            diemDen: diemDen
        };
        
        setLichTrinhDuLien([...lichTrinhDuLien, mucXinThem]);
        message.success(`Đã thêm ${diemDen.tenDiemDen} vào lịch trình ngày ${mucXinThem.ngayThu}!`);
    };

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Title level={2}>Khám phá điểm đến</Title>
            
            <Space style={{ marginBottom: 24 }} wrap>
                <div>
                    <Text strong>Loại hình: </Text>
                    <Select defaultValue="tất cả" style={{ width: 150 }} onChange={value => setLoaiHinhLoc(value)}>
                        <Option value="tất cả">Tất cả</Option>
                        <Option value="biển">Biển</Option>
                        <Option value="núi">Núi</Option>
                        <Option value="thành phố">Thành phố</Option>
                    </Select>
                </div>
                
                <div>
                    <Text strong>Sắp xếp: </Text>
                    <Select defaultValue="mặc định" style={{ width: 200 }} onChange={value => setTieuChiSapXep(value)}>
                        <Option value="mặc định">Mặc định</Option>
                        <Option value="gia_thap_den_cao">Giá: Thấp đến Cao</Option>
                        <Option value="gia_cao_den_thap">Giá: Cao đến Thấp</Option>
                        <Option value="danh_gia_cao">Đánh giá cao nhất</Option>
                    </Select>
                </div>
            </Space>

            <Row gutter={[24, 24]}>
                {danhSachHienThi.map((diemDen) => (
                    <Col xs={24} sm={12} md={8} lg={6} key={diemDen.id}>
                        <Card
                            hoverable
                            cover={<img alt={diemDen.tenDiemDen} src={diemDen.hinhAnh} style={{ height: 200, objectFit: 'cover' }} />}
                            actions={[
                                <Button type="primary" icon={<PlusOutlined />} onClick={() => themVaoLichTrinh(diemDen)}>
                                    Thêm vào lịch trình
                                </Button>
                            ]}
                        >
                            <Meta 
                                title={diemDen.tenDiemDen} 
                                description={
                                    <div>
                                        <Text type="secondary">{diemDen.moTa}</Text><br/>
                                        <Text strong>{diemDen.loaiHinh.toUpperCase()}</Text><br/>
                                        <Text>Chi phí ước tính: {(diemDen.chiPhiAnUong + diemDen.chiPhiDiChuyen + diemDen.chiPhiLuuTru).toLocaleString()} VNĐ</Text><br/>
                                        <Rate disabled defaultValue={diemDen.danhGia} allowHalf />
                                    </div>
                                } 
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            {danhSachHienThi.length === 0 && (
                <div style={{ textAlign: 'center', marginTop: 50 }}>
                    <Text type="secondary">Không tìm thấy điểm đến nào phù hợp.</Text>
                </div>
            )}
        </div>
    );
};
export default KhamPhaDiemDen;
