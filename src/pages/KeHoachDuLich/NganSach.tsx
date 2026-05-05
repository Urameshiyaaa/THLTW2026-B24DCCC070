import { useMemo, useState } from 'react';
import { Card, Row, Col, Typography, InputNumber, Button, Alert, Statistic, Space } from 'antd';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/DuLichContext';


const { Title, Text } = Typography;
const COLORS_BIEU_DO = ['#0088FE', '#00C49F', '#FFBB28'];

const NganSach = () => {
    const { lichTrinhDuLien, nganSachTong, setNganSachTong } = useAppContext();
    const [nganSachSuaDong, setNganSachSuaDong] = useState<number | null>(nganSachTong);

    const capNhatNganSach = () => {
        if (nganSachSuaDong !== null && nganSachSuaDong >= 0) {
            setNganSachTong(nganSachSuaDong);
        }
    };

    const chiPhiTrinh = useMemo(() => {
        let tongAnUong = 0;
        let tongDiChuyen = 0;
        let tongLuuTru = 0;

        lichTrinhDuLien.forEach(muc => {
            tongAnUong += muc.diemDen.chiPhiAnUong;
            tongDiChuyen += muc.diemDen.chiPhiDiChuyen;
            tongLuuTru += muc.diemDen.chiPhiLuuTru;
        });

        const tongCong = tongAnUong + tongDiChuyen + tongLuuTru;

        return {
            tongAnUong,
            tongDiChuyen,
            tongLuuTru,
            tongCong,
            duLieuBieuDo: [
                { name: 'Ăn uống', value: tongAnUong },
                { name: 'Di chuyển', value: tongDiChuyen },
                { name: 'Lưu trú', value: tongLuuTru },
            ]
        };
    }, [lichTrinhDuLien]);

    const vuotNganSach = chiPhiTrinh.tongCong > nganSachTong;

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Title level={2}>Quản lý ngân sách</Title>
            
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={8}>
                    <Card title="Cài đặt ngân sách">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <Text strong>Tổng ngân sách kế hoạch (VNĐ): </Text>
                            <Space>
                                <InputNumber
                                    style={{ width: 200 }}
                                    value={nganSachSuaDong}
                                    onChange={(val) => setNganSachSuaDong(val)}
                                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                />
                                <Button type="primary" onClick={capNhatNganSach}>Cập nhật</Button>
                            </Space>
                            
                            <Statistic 
                                title="Tổng chi phí dự kiến" 
                                value={chiPhiTrinh.tongCong} 
                                suffix="VNĐ"
                                valueStyle={{ color: vuotNganSach ? '#cf1322' : '#3f8600' }}
                            />

                            {vuotNganSach && (
                                <Alert
                                    message="Cảnh báo: Vượt ngân sách!"
                                    description={`Bạn đã chi tiêu vượt quá ${(chiPhiTrinh.tongCong - nganSachTong).toLocaleString()} VNĐ so với kế hoạch ban đầu.`}
                                    type="error"
                                    showIcon
                                />
                            )}
                            
                            {!vuotNganSach && chiPhiTrinh.tongCong > 0 && (
                                <Alert
                                    message="An toàn"
                                    description={`Bạn vẫn còn dư ${(nganSachTong - chiPhiTrinh.tongCong).toLocaleString()} VNĐ để tiếp tục chi tiêu.`}
                                    type="success"
                                    showIcon
                                />
                            )}
                        </Space>
                    </Card>
                </Col>

                <Col xs={24} lg={16}>
                    <Card title="Phân bổ ngân sách" style={{ height: '100%' }}>
                        {chiPhiTrinh.tongCong > 0 ? (
                            <div style={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={chiPhiTrinh.duLieuBieuDo}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={true}
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={120}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {chiPhiTrinh.duLieuBieuDo.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS_BIEU_DO[index % COLORS_BIEU_DO.length]} />
                                            ))}
                                        </Pie>
                                        {/* @ts-ignore */}
                                        <Tooltip formatter={(value: number) => value.toLocaleString() + ' VNĐ'} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <Alert message="Chưa có thông tin" description="Vui lòng thêm điểm đến vào lịch trình để xem biểu đồ chi phí." type="info" />
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};
export default NganSach;
