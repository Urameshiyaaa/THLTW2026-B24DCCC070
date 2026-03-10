import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, InputNumber, Popconfirm, Space } from 'antd';
import moment from 'moment';
import { BuoiHoc, MonHoc } from '@/services/QuanLyHocTap/typings';
import DeleteOutlined from '@ant-design/icons/lib/icons/DeleteOutlined';
import EditOutlined from '@ant-design/icons/lib/icons/EditOutlined';



interface Props {
  danhSachBuoiHoc: BuoiHoc[];
  setDanhSachBuoiHoc: React.Dispatch<React.SetStateAction<BuoiHoc[]>>;
  danhSachMonHoc: MonHoc[];
}

const QuanLyTienDo: React.FC<Props> = ({danhSachBuoiHoc, setDanhSachBuoiHoc, danhSachMonHoc}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const openModal = (record?: BuoiHoc) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        thoiGian: moment(record.thoiGian, 'YYYY-MM-DD'),
      });
    } 
    else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSave = (values: any) => {
    const buoiHocData: BuoiHoc = {
      id: editingId ? editingId : Date.now().toString(), 
      idMonHoc: values.idMonHoc,
      thoiGian: values.thoiGian.format('YYYY-MM-DD'),
      thoiLuong: values.thoiLuong,
      noiDung: values.noiDung,
      ghiChu: values.ghiChu,
    };

    if (editingId) {
      setDanhSachBuoiHoc(prev => prev.map(b => b.id === editingId ? buoiHocData : b));
    } 
    else {
      setDanhSachBuoiHoc(prev => [buoiHocData, ...prev]);
    }
    
    setIsModalOpen(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleXoa = (id: string) => {
    setDanhSachBuoiHoc(prev => prev.filter(b => b.id !== id));
  };

  const listCot = [
    { 
      title: 'Môn học', 
      dataIndex: 'idMonHoc', 
      align: 'center',
      render: (id: string) => danhSachMonHoc.find(m => m.id === id)?.tenMon || 'Không xác định' 
    },
    { title: 'Thời gian', dataIndex: 'thoiGian', align: 'center' },
    { title: 'Thời lượng (Giờ)', dataIndex: 'thoiLuong', align: 'center' },
    { title: 'Nội dung', dataIndex: 'noiDung' },
    { title: 'Ghi chú', dataIndex: 'ghiChu' },
    {
      title: 'Thao tác',
      align: 'center',
      render: (_: string, record: BuoiHoc) => (
        <Space size="small">
            <Button 
              type="link" 
              icon={<EditOutlined />} 
              onClick={() => openModal(record)}
            >
              Sửa
            </Button>
          
          <Popconfirm 
            title="Xóa buổi học này?" 
            onConfirm={() => handleXoa(record.id)} 
            okText="Xóa" 
            cancelText="Hủy"
          >
              <Button 
                type="link" 
                danger 
                icon={<DeleteOutlined />} 
              >
                Xóa
              </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => openModal()} style={{ marginBottom: 16 }}>Ghi nhận buổi học</Button>
      <Table dataSource={danhSachBuoiHoc} columns={listCot} rowKey="id" />

      <Modal title="Thêm buổi học" visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
            
          <Form.Item name="idMonHoc" label="Môn học" rules={[{ required: true }]}>
            <Select options={danhSachMonHoc.map(m => ({ value: m.id, label: m.tenMon }))} />
          </Form.Item>

          <Form.Item name="thoiGian" label="Ngày học" rules={[{ required: true }]} initialValue={moment()}>
            <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
          </Form.Item>

          <Form.Item name="thoiLuong" label="Thời lượng (Giờ)" rules={[{ required: true }]}>
            <InputNumber min={0.5} step={0.5} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="noiDung" label="Nội dung đã học" rules={[{ required: true }]}>
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item name="ghiChu" label="Ghi chú">
            <Input />
          </Form.Item>

        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyTienDo;