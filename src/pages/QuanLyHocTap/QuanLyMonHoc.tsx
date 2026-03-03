import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm } from 'antd';
import { MonHoc } from '@/services/QuanLyHocTap/typings';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';



interface Props {
  danhSachMonHoc: MonHoc[];
  setDanhSachMonHoc: React.Dispatch<React.SetStateAction<MonHoc[]>>;
}

const QuanLyMonHoc: React.FC<Props> = ({ danhSachMonHoc, setDanhSachMonHoc }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleLuu = (values: { tenMon: string }) => {
    if (editingId) {
      setDanhSachMonHoc(prev => prev.map(m => m.id === editingId ? { ...m, tenMon: values.tenMon } : m));
    } 
    else {
      setDanhSachMonHoc(prev => [...prev, { id: Date.now().toString(), tenMon: values.tenMon }]);
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleDelete = (id: string) => {
    setDanhSachMonHoc(prev => prev.filter(m => m.id !== id));
  };

  const openModal = (monHoc?: MonHoc) => {
    if (monHoc) {
      setEditingId(monHoc.id);
      form.setFieldsValue({ tenMon: monHoc.tenMon });
    }
    else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const listCot = [
    { title: 'Tên môn học',  align: 'center', dataIndex: 'tenMon', key: 'tenMon',width: 110, },
    {
      title: 'Thao tác',
      key: 'thaoTac',
      align: 'center',
      width: 110,
      render: (_: string, record: MonHoc) => (
        <Space size="small">
            <Button 
                type="link" 
                icon={<EditOutlined />} 
                onClick={() => openModal(record)}
            >
                Sửa
            </Button>
          <Popconfirm title="Bạn có chắc chắn muốn xóa?" onConfirm={() => handleDelete(record.id)}>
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
      <Button type="primary" onClick={() => openModal()} style={{ marginBottom: 16 }}>Thêm môn học</Button>
      <Table dataSource={danhSachMonHoc} columns={listCot} rowKey="id" pagination={false} />

      <Modal title={editingId ? 'Sửa môn học' : 'Thêm môn học'} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleLuu}>
          <Form.Item name="tenMon" label="Tên môn học" rules={[{ required: true, message: 'Vui lòng nhập tên môn!' }]}>
            <Input placeholder="Nhập tên môn học" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyMonHoc;