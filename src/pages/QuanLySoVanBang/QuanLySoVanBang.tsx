import { useState } from 'react';
import { Table, Button, Modal, Form, InputNumber } from 'antd';
import { useAppContext } from '../context/AppContext';


export const QuanLySoVanBang = () => {
  const { danhSachSoVanBang, themSoVanBang } = useAppContext();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleAdd = (values: { nam: number }) => {
    themSoVanBang(values.nam);
    setIsModalVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: 'Mã Sổ', dataIndex: 'id', align:'center' },
    { title: 'Năm Cấp Bằng', dataIndex: 'nam', align:'center', render: (nam: number) => <strong>Năm {nam}</strong> },
  ];

  return (
    <div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Sổ Văn Bằng</h2>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>Mở Sổ Mới</Button>
      </div>

      <Table dataSource={danhSachSoVanBang} columns={columns} rowKey="id" locale={{ emptyText: "Chưa có sổ nào được mở", }} />

      <Modal title="Mở Sổ Văn Bằng Mới" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleAdd}>

          <Form.Item 
            name="nam" 
            label="Năm cấp bằng" 
            rules={[{ required: true, message: 'Vui lòng nhập năm!' }]}
          >
            <InputNumber placeholder="Ví dụ: 2026" style={{ width: '100%' }} min={1}  />
          </Form.Item>

        </Form>
      </Modal>
      
    </div>
  );
};