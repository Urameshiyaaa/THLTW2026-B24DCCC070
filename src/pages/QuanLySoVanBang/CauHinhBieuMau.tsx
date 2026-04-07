import { useState } from 'react';
import { Table, Form, Input, Select, Button, Space, } from 'antd';
import { useAppContext } from '@/pages/context/AppContext';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';



export const CauHinhBieuMau = () => {
  const { cauHinhTruong, themTruongCauHinh, xoaTruongCauHinh, suaTruongCauHinh } = useAppContext();
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<string | null>(null);

  const onFinish = (values: any) => {
    if (editingId) {
      suaTruongCauHinh(editingId, values);
      setEditingId(null);
    } 
    else {
      themTruongCauHinh(values);
    }
    form.resetFields();
  };

  const handleEdit = (record: any) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    form.resetFields();
  };

  const columns = [
    { title: 'Tên trường thông tin', dataIndex: 'tenTruong', key: 'tenTruong', align:'center' },
    { title: 'Kiểu dữ liệu', dataIndex: 'kieuDuLieu', key: 'kieuDuLieu', align:'center' },
    {
      title: 'Hành động', key: 'action', align:'center',
      render: (_: any, record: any) => (
       <Space>
          <Button type="link" onClick={() => handleEdit(record)} icon={<EditOutlined/>}>Sửa</Button>
          <Button danger onClick={() => xoaTruongCauHinh(record.id)} icon={<DeleteOutlined/>}>Xóa</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>

      <h2>Cấu hình Phụ lục Văn Bằng</h2>
      
      <Form form={form} layout="inline" onFinish={onFinish} style={{ marginBottom: 20 }}>

        <Form.Item name="tenTruong" rules={[{ required: true, message: 'Nhập tên trường!' }]}>
          <Input placeholder="Dân tộc, Điểm TB,..." />
        </Form.Item>

        <Form.Item name="kieuDuLieu" rules={[{ required: true, message: 'Chọn kiểu dữ liệu!' }]}>
          <Select placeholder="Chọn kiểu dữ liệu" style={{ width: 150 }}>
            <Select.Option value="String">Chuỗi (String)</Select.Option>
            <Select.Option value="Number">Số (Number)</Select.Option>
            <Select.Option value="Date">Ngày tháng (Date)</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            {editingId ? 'Cập nhật' : 'Thêm trường'}
          </Button>
          
          {editingId && (
            <Button style={{ marginLeft: 8 }} onClick={handleCancelEdit}>
              Hủy
            </Button>
          )}
        </Form.Item>
      </Form>

      <Table dataSource={cauHinhTruong} columns={columns} rowKey="id" />

    </div>
  );
};