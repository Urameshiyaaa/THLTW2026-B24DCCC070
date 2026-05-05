import React, { useState } from 'react';
import { Table, Button, Modal, Form, Select, DatePicker, InputNumber, Tag } from 'antd';
import moment from 'moment';
import { MucTieu, BuoiHoc, MonHoc } from '@/services/QuanLyHocTap/typings';



interface Props {
  danhSachMucTieu: MucTieu[];
  setDanhSachMucTieu: React.Dispatch<React.SetStateAction<MucTieu[]>>;
  danhSachBuoiHoc: BuoiHoc[];
  danhSachMonHoc: MonHoc[];
}

const QuanLyMucTieu: React.FC<Props> = ({ danhSachMucTieu, setDanhSachMucTieu, danhSachBuoiHoc, danhSachMonHoc }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const handleSave = (values: any) => {
    const newMucTieu: MucTieu = {
      id: Date.now().toString(),
      thangNam: values.thangNam.format('YYYY-MM'),
      idMonHoc: values.idMonHoc === 'all' ? undefined : values.idMonHoc,
      thoiLuongMucTieu: values.thoiLuongMucTieu,
    };
    setDanhSachMucTieu(prev => [...prev, newMucTieu]);
    setIsModalOpen(false);
    form.resetFields();
  };

  const tinhTimeThucTe = (thangNam: string, idMonHoc?: string) => {
    return danhSachBuoiHoc.filter(b => b.thoiGian.startsWith(thangNam) && (!idMonHoc || b.idMonHoc === idMonHoc)).reduce((tong, buoi) => tong + buoi.thoiLuong, 0);
  };

  const listCot = [
    { title: 'Tháng', dataIndex: 'thangNam', align: 'center' },
    { 
      title: 'Phạm vi', 
      dataIndex: 'idMonHoc',
      align: 'center',
      render: (id?: string) => id ? danhSachMonHoc.find(m => m.id === id)?.tenMon : <b>Tổng tất cả</b>
    },
    { title: 'Mục tiêu (Giờ)', dataIndex: 'thoiLuongMucTieu', align: 'center' },
    { 
      title: 'Thực tế (Giờ)', 
      key: 'thucTe',
      align: 'center',
      render: (_: string, record: MucTieu) => tinhTimeThucTe(record.thangNam, record.idMonHoc)
    },
    {
      title: 'Trạng thái',
      key: 'trangThai',
      align: 'center',
      render: (_: string, record: MucTieu) => {
        const thucTe = tinhTimeThucTe(record.thangNam, record.idMonHoc);
        const dat = thucTe >= record.thoiLuongMucTieu;
        return <Tag color={dat ? 'success' : 'processing'}>{dat ? 'Đạt mục tiêu' : 'Đang tiến hành'}</Tag>;
      }
    }
  ];

  return (
    <div>
      <Button type="primary" onClick={() => setIsModalOpen(true)} style={{ marginBottom: 16 }}>Thêm mục tiêu tháng</Button>
      <Table dataSource={danhSachMucTieu} columns={listCot} rowKey="id" />

      <Modal title="Thiết lập mục tiêu" visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave} initialValues={{ idMonHoc: 'all', thangNam: moment() }}>

          <Form.Item name="thangNam" label="Tháng áp dụng" rules={[{ required: true }]}>
            <DatePicker picker="month" style={{ width: '100%' }} format="YYYY-MM" />
          </Form.Item>

          <Form.Item name="idMonHoc" label="Môn học (Chọn Tổng nếu muốn đặt mục tiêu chung)">
            <Select>
              <Select.Option value="all">Tổng tất cả môn học</Select.Option>
              {danhSachMonHoc.map(m => <Select.Option key={m.id} value={m.id}>{m.tenMon}</Select.Option>)}
            </Select>
          </Form.Item>

          <Form.Item name="thoiLuongMucTieu" label="Mục tiêu thời lượng (Giờ)" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyMucTieu;