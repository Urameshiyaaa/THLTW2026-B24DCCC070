import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, Popconfirm, message } from 'antd';
import { DonDangKy } from '@/services/QuanLyCLB/typings';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';



interface Props {
  danhSachDon: DonDangKy[];
  setDanhSachDon: React.Dispatch<React.SetStateAction<DonDangKy[]>>;
}

const { Option } = Select;
const TaoDonDangKy: React.FC<Props> = ({ danhSachDon, setDanhSachDon }) => {
  const [hienThiModal, setHienThiModal] = useState(false);
  const [donDangSua, setDonDangSua] = useState<DonDangKy | null>(null);
  const [form] = Form.useForm();

  const moModalThemSua = (don?: DonDangKy) => {
    setDonDangSua(don || null);
    if (don) {
      form.setFieldsValue(don);
    } 
    else {
      form.resetFields();
    }
    setHienThiModal(true);
  };

  const xuLyLuuDon = (values: any) => {
    const duLieuMoi: DonDangKy = {
      ...values,
      id: donDangSua ? donDangSua.id : `d${Date.now()}`,
      trangThai: donDangSua ? donDangSua.trangThai : 'Pending',
      ghiChu: donDangSua ? donDangSua.ghiChu : '',
    };

    if (donDangSua) {
      setDanhSachDon(prev => prev.map(item => item.id === donDangSua.id ? duLieuMoi : item));
      message.success('Cập nhật đơn thành công!');
    } 
    else {
      setDanhSachDon([duLieuMoi, ...danhSachDon]);
      message.success('Thêm mới đơn thành công!');
    }
    setHienThiModal(false);
  };

  const xuLyXoa = (id: string) => {
    setDanhSachDon(prev => prev.filter(item => item.id !== id));
    message.success('Đã xóa đơn đăng ký!');
  };

  const listCot = [
    { title: 'Họ Tên', dataIndex: 'hoTen',align: 'center' },
    { title: 'Email', dataIndex: 'email', align: 'center' },
    { title: 'SĐT', dataIndex: 'sdt', align: 'center' },
    { title: 'Câu Lạc Bộ (ID)', dataIndex: 'idCLB', align: 'center' },
    {
      title: 'Thao Tác',
      align: 'center',
      render: (_: any, record: DonDangKy) => (
        <Space>

          <Button type="dashed" icon={<EditOutlined />} onClick={() => moModalThemSua(record)}>Sửa</Button>

          <Popconfirm title="Chắc chắn xóa đơn này?" onConfirm={() => xuLyXoa(record.id)}>
            <Button type="primary" icon={<DeleteOutlined />} size="small">Xóa</Button>
          </Popconfirm>

        </Space>
      )
    }
  ];

  return (
    <div>

      <div style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => moModalThemSua()}>+ Tạo Đơn Đăng Ký Mới</Button>
      </div>

      <Table columns={listCot} dataSource={danhSachDon} rowKey="id" bordered />

      <Modal
        title={donDangSua ? "Chỉnh Sửa Đơn Đăng Ký" : "Thêm Mới Đơn Đăng Ký"}
        visible={hienThiModal}
        onCancel={() => setHienThiModal(false)}
        onOk={() => form.submit()}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={xuLyLuuDon}>

          <Form.Item name="hoTen" label="Họ Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
          <Form.Item name="sdt" label="Số điện thoại" rules={[{ required: true }]}><Input /></Form.Item>

          <Form.Item name="gioiTinh" label="Giới tính" rules={[{ required: true }]}>
            <Select>
              <Option value="Nam">Nam</Option>
              <Option value="Nữ">Nữ</Option>
              <Option value="Khác">Khác</Option>
            </Select>
          </Form.Item>

          <Form.Item name="diaChi" label="Địa chỉ"><Input /></Form.Item>
          <Form.Item name="soTruong" label="Sở trường"><Input /></Form.Item>
          <Form.Item name="idCLB" label="ID Câu Lạc Bộ muốn vào" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="lyDoDangKy" label="Lý do đăng ký"><Input.TextArea rows={3} /></Form.Item>

        </Form>
      </Modal>

    </div>
  );
};

export default TaoDonDangKy;