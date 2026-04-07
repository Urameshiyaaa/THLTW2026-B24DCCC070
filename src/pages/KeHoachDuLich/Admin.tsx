import { useState, useMemo } from 'react';
import { Card, Button, Table, Space, Modal, Form, Input, InputNumber, Select, Row, Col, Statistic, Popconfirm, message, Typography } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useAppContext } from '../context/DuLichContext';
import { DiemDen } from '@/services/KeHoachDuLich/typings';



const { Option } = Select;
const { Title } = Typography;

const AdminPage = () => {
    const { danhSachDiemDen, setDanhSachDiemDen, lichTrinhDuLien } = useAppContext();
    const [hienThiModal, setHienThiModal] = useState<boolean>(false);
    const [diemDenChinhSua, setDiemDenChinhSua] = useState<DiemDen | null>(null);
    const [form] = Form.useForm();

    const thongKeLichTrinh = useMemo(() => {
        const soLichTrinh = lichTrinhDuLien.length;
        
        let doanhThu = 0;
        const demDiaDiem: Record<string, number> = {};
        
        lichTrinhDuLien.forEach(muc => {
            doanhThu += muc.diemDen.chiPhiAnUong + muc.diemDen.chiPhiDiChuyen + muc.diemDen.chiPhiLuuTru;
            
            const ten = muc.diemDen.tenDiemDen;
            demDiaDiem[ten] = (demDiaDiem[ten] || 0) + 1;
        });
        
        let diaDiemPhoBien = 'Chưa có';
        let maxCount = 0;
        Object.keys(demDiaDiem).forEach(ten => {
            if (demDiaDiem[ten] > maxCount) {
                maxCount = demDiaDiem[ten];
                diaDiemPhoBien = ten;
            }
        });

        return { soLichTrinh, doanhThu, diaDiemPhoBien };
    }, [lichTrinhDuLien]);

    const isEditMode = !!diemDenChinhSua;

    const cotThongTin = [
        {
            title: 'Hình ảnh',
            dataIndex: 'hinhAnh',
            align: 'center',
            key: 'hinhAnh',
            render: (text: string) => <img src={text} alt="img" style={{ width: 80, height: 50, objectFit: 'cover' }} />
        },
        {
            title: 'Tên Điểm Đến',
            dataIndex: 'tenDiemDen',
            key: 'tenDiemDen',
        },
        {
            title: 'Loại hình',
            dataIndex: 'loaiHinh',
            align: 'center',
            key: 'loaiHinh',
        },
        {
            title: 'Đánh giá',
            dataIndex: 'danhGia',
            align: 'center',
            key: 'danhGia',
        },
        {
            title: 'Hành động',
            align: 'center',
            key: 'action',
            render: (_: any, record: DiemDen) => (
                <Space size="middle">
                    <Button 
                        type="primary" 
                        icon={<EditOutlined />} 
                        onClick={() => moDialogChinhSua(record)} 
                    />
                    <Popconfirm 
                        title="Bạn có chắc chắn muốn xoá điểm đến này?" 
                        onConfirm={() => xoaDiemDen(record.id)}
                        okText="Đồng ý"
                        cancelText="Huỷ"
                    >
                        <Button type="primary" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const moDialogThemMoi = () => {
        setDiemDenChinhSua(null);
        form.resetFields();
        setHienThiModal(true);
    };

    const moDialogChinhSua = (record: DiemDen) => {
        setDiemDenChinhSua(record);
        form.setFieldsValue(record);
        setHienThiModal(true);
    };

    const dongDialog = () => {
        setHienThiModal(false);
        setDiemDenChinhSua(null);
        form.resetFields();
    };

    const xoaDiemDen = (id: string) => {
        const dSMoi = danhSachDiemDen.filter(d => d.id !== id);
        setDanhSachDiemDen(dSMoi);
        message.success('Đã xoá thành công!');
    };

    const onFinish = (values: any) => {
        if (isEditMode && diemDenChinhSua) {
            const dsMoi = danhSachDiemDen.map(d => {
                if (d.id === diemDenChinhSua.id) {
                    return { ...d, ...values };
                }
                return d;
            });
            setDanhSachDiemDen(dsMoi);
            message.success('Cập nhật thành công!');
        } 
        else {
            const diemXinThem: DiemDen = {
                ...values,
                id: Date.now().toString() + Math.random().toString()
            };
            setDanhSachDiemDen([...danhSachDiemDen, diemXinThem]);
            message.success('Thêm mới thành công!');
        }
        dongDialog();
    };

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Title level={2}>Trang Quản Trị Hệ Thống</Title>
            
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="Lịch trình được tạo (Tháng này)" value={thongKeLichTrinh.soLichTrinh} suffix="lượt" />
                    </Card>
                </Col>

                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="Địa điểm phổ biến nhất" value={thongKeLichTrinh.diaDiemPhoBien} valueStyle={{ fontSize: 20 }} />
                    </Card>
                </Col>

                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="Doanh thu dự kiến" value={thongKeLichTrinh.doanhThu} suffix="VNĐ" />
                    </Card>
                </Col>
            </Row>

            <Card 
                title="Danh Sách Điểm Đến" 
                extra={<Button type="primary" icon={<PlusOutlined />} onClick={moDialogThemMoi}>Thêm Điểm Đến</Button>}
            >
                <Table 
                    columns={cotThongTin} 
                    dataSource={danhSachDiemDen} 
                    rowKey="id" 
                    pagination={{ pageSize: 5 }}
                />
            </Card>

            <Modal
                title={isEditMode ? 'Chỉnh sửa điểm đến' : 'Thêm điểm đến mới'}
                visible={hienThiModal}
                onCancel={dongDialog}
                onOk={() => form.submit()}
                width={700}
                okText="Lưu"
                cancelText="Hủy"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="tenDiemDen" label="Tên điểm đến" rules={[{ required: true, message: 'Vui lòng nhập' }]}>
                                <Input placeholder="Ví dụ: Kyoto" />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item name="loaiHinh" label="Loại hình" rules={[{ required: true, message: 'Vui lòng chọn' }]}>
                                <Select placeholder="Chọn loại hình">
                                    <Option value="biển">Biển</Option>
                                    <Option value="núi">Núi</Option>
                                    <Option value="thành phố">Thành phố</Option>
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item name="hinhAnh" label="Đường dẫn hình ảnh (URL)" >
                                <Input placeholder="https://" />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item name="moTa" label="Mô tả" rules={[{ required: true, message: 'Vui lòng nhập' }]}>
                                <Input.TextArea rows={3} placeholder="Nhập mô tả về điểm đến" />
                            </Form.Item>
                        </Col>

                        <Col span={8}>
                            <Form.Item name="thoiGianThamQuan" label="Thời gian tham quan(Giờ)" rules={[{ required: true }]}>
                                <InputNumber min={1} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>

                        <Col span={8}>
                            <Form.Item name="danhGia" label="Đánh giá (1-5 sao)" rules={[{ required: true }]}>
                                <InputNumber min={1} max={5} step={0.5} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>

                        <Col span={8}>
                            <Form.Item name="chiPhiAnUong" label="Chi phí ăn uống" rules={[{ required: true }]}>
                                <InputNumber min={0} step={100000} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item name="chiPhiLuuTru" label="Chi phí lưu trú" rules={[{ required: true }]}>
                                <InputNumber min={0} step={100000} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item name="chiPhiDiChuyen" label="Chi phí di chuyển" rules={[{ required: true }]}>
                                <InputNumber min={0} step={100000} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </div>
    );
};
export default AdminPage;
