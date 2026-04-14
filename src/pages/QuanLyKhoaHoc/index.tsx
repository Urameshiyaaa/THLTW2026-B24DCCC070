import { useState } from 'react';
import { Button, Form, Input, InputNumber, message, Modal, Popconfirm, Select, Row, Col, Tag } from "antd";
import { KhoaHoc } from '@/services/QuanLyKhoaHoc/typings';
import { TrangThai } from '@/services/QuanLyKhoaHoc/constant';
import { listGiangVien, mockData } from '@/services/QuanLyKhoaHoc/mockData';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';



const { Option } = Select;
const QuanLyKhoaHoc = () => {
    const [listKhoaHoc, setListKhoaHoc] = useState<KhoaHoc[]>(mockData);
    const [editKhoaHoc, setEditKhoaHoc] = useState<KhoaHoc | null>(null);
    const [openModal, setOpenModal] = useState(false);
    const [search, setSearch] = useState("");

    const [form] = Form.useForm();

    const delKH = (id: number) => {
        const newData = listKhoaHoc.filter((item) => item.id !== id);
        setListKhoaHoc(newData);
        message.success("Xóa khóa học thành công!");
    };

    const editKH = (record: KhoaHoc) => {
        setEditKhoaHoc(record);
        form.setFieldsValue(record);
        setOpenModal(true);
    };

    const saveKH = (values: any) => {
        if (editKhoaHoc) {
            const updateKH = listKhoaHoc.map((item) => {
                if (item.id === editKhoaHoc.id) {
                    return { ...item, ...values };
                }
                return item;
            });
            setListKhoaHoc(updateKH);
            message.success("Cập nhật khóa học thành công!");
        }
        else {
            const newId = listKhoaHoc.length > 0 ? Math.max(...listKhoaHoc.map(item => item.id)) + 1 : 1;
            const newKH: KhoaHoc = {
                id: newId,
                tenKhoaHoc: values.tenKhoaHoc,
                giangVien: values.giangVien,
                soLuongHocVien: values.soLuongHocVien,
                trangThai: values.trangThai,
                moTa: values.moTa
            };
            const updateKH = [...listKhoaHoc, newKH];
            setListKhoaHoc(updateKH);
            message.success("Thêm khóa học thành công!");
        }

        setOpenModal(false);
        setEditKhoaHoc(null);
        form.resetFields();
    };

    const listCot: IColumn<KhoaHoc>[] = [
        {
            title: 'Mã KH',
            width: 80,
            dataIndex: 'id',
            align: 'center',
        },
        {
            title: 'Tên khóa học',
            dataIndex: 'tenKhoaHoc',
            width: 250,
            filterType: 'string',
        },
        {
            title: 'Giảng viên',
            dataIndex: 'giangVien',
            width: 150,
            align: 'center',
            filterType: 'select',
            filterData: listGiangVien.map(gv => ({ label: gv, value: gv })),
        },
        {
            title: 'SL Học viên',
            width: 120,
            dataIndex: 'soLuongHocVien',
            align: 'center',
            sortable: true,
        },
        {
            title: 'Trạng thái',
            width: 150,
            dataIndex: 'trangThai',
            align: 'center',
            filterType: 'select',
            filterData: Object.values(TrangThai).map(tt => ({ label: tt, value: tt })),
            render: (val: TrangThai) => {
                let color = 'default';
                if (val === TrangThai.DANG_MO) color = 'success';
                else if (val === TrangThai.TAM_DUNG) color = 'warning';
                else if (val === TrangThai.DA_KET_THUC) color = 'error';
                return <Tag color={color}>{val}</Tag>;
            }
        },
        {
            title: 'Thao tác',
            width: 150,
            align: 'center',
            render: (_, record) => {
                const onlyDel = record.soLuongHocVien === 0;

                return (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <Button
                            type="primary"
                            ghost
                            onClick={() => editKH(record)}
                            icon={<EditOutlined />}
                        ></Button>

                        {onlyDel ? (
                            <Popconfirm
                                title="Bạn có chắc chắn muốn xóa khóa học này?"
                                onConfirm={() => delKH(record.id)}
                                okText="Có"
                                cancelText="Không"
                            >
                                <Button
                                    type="primary"
                                    danger
                                    icon={<DeleteOutlined />}
                                ></Button>
                            </Popconfirm>
                        ) : (
                            <Button
                                type="primary"
                                danger
                                disabled
                                title="Chỉ được xóa khóa học chưa có sinh viên"
                                icon={<DeleteOutlined />}
                            ></Button>
                        )}
                    </div>
                )
            }
        }
    ];

    const filteredData = listKhoaHoc.filter((item) =>
        item.tenKhoaHoc.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <>
            <div style={{ fontSize: '24px', marginBottom: '20px', padding: '10px' }}>Quản lý khóa học online</div>

            <div style={{ marginBottom: '16px', display: 'flex' }}>
                <Input.Search
                    placeholder="Tìm kiếm theo tên khóa học..."
                    allowClear
                    enterButton
                    style={{ width: 300 }}
                    onChange={(e) => setSearch(e.target.value)}
                    onSearch={(values) => setSearch(values)}
                />
            </div>

            <TableStaticData
                data={filteredData}
                columns={listCot}
                hasCreate={true}
                setShowEdit={(show) => {
                    if (show) {
                        setEditKhoaHoc(null);
                        form.resetFields();
                        setOpenModal(true);
                    }
                }}
            />

            <Modal
                title={editKhoaHoc ? "Cập nhật khóa học" : "Thêm khóa học mới"}
                visible={openModal}
                width={700}
                onCancel={() => {
                    setOpenModal(false);
                    setEditKhoaHoc(null);
                    form.resetFields();
                }}
                onOk={() => form.submit()}
                okText={editKhoaHoc ? "Lưu thay đổi" : "Thêm mới"}
                cancelText="Hủy"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={saveKH}
                    initialValues={{
                        soLuongHocVien: 0,
                        trangThai: TrangThai.DANG_MO
                    }}
                >
                    <Form.Item
                        label="Tên khóa học"
                        name="tenKhoaHoc"
                        rules={[
                            { required: true, message: 'Vui lòng nhập tên khóa học!' },
                            { max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value) return Promise.resolve();

                                    const duplicate = listKhoaHoc.some(kh => kh.tenKhoaHoc.toLowerCase() === value.toLowerCase() && kh.id !== (editKhoaHoc?.id || -1));

                                    if (duplicate) {
                                        return Promise.reject(new Error('Tên khóa học đã tồn tại!'));
                                    }
                                    return Promise.resolve();
                                },
                            })
                        ]}
                    >
                        <Input placeholder="Nhập tên khóa học (tối đa 100 ký tự)" maxLength={100} />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Giảng viên"
                                name="giangVien"
                                rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
                            >
                                <Select placeholder="Chọn giảng viên">
                                    {listGiangVien.map(gv => (
                                        <Option key={gv} value={gv}>{gv}</Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Trạng thái"
                                name="trangThai"
                                rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                            >
                                <Select placeholder="Chọn trạng thái">
                                    <Option value={TrangThai.DANG_MO}>{TrangThai.DANG_MO}</Option>
                                    <Option value={TrangThai.TAM_DUNG}>{TrangThai.TAM_DUNG}</Option>
                                    <Option value={TrangThai.DA_KET_THUC}>{TrangThai.DA_KET_THUC}</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        label="Số lượng học viên"
                        name="soLuongHocVien"
                        rules={[
                            { required: true, message: 'Vui lòng nhập số lượng!' },
                            { type: 'number', min: 0, message: 'Số lượng phải là số không âm!' }
                        ]}
                    >
                        <InputNumber style={{ width: '100%' }} placeholder="Nhập số lượng học viên" />
                    </Form.Item>

                    <Form.Item
                        label="Mô tả khóa học (HTML hỗ trợ)"
                        name="moTa"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mô tả khóa học!' }
                        ]}
                    >
                        <Input.TextArea rows={4} placeholder="Nhập mô tả khóa học" />
                    </Form.Item>

                </Form>
            </Modal>
        </>
    )
}

export default QuanLyKhoaHoc;
