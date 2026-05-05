import { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker } from 'antd';
import { useAppContext } from '../context/AppContext';


export const QuanLyQuyetDinh = () => {
  const { danhSachQuyetDinh, themQuyetDinh, danhSachSoVanBang } = useAppContext();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleAdd = (values: any) => {
    const formattedValues = {
      ...values,
      ngayBanHanh: values.ngayBanHanh.format('DD-MM-YYYY'),
    };
    themQuyetDinh(formattedValues);
    setIsModalVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: 'Số Quyết Định', dataIndex: 'soQD', align:'center' },
    { title: 'Ngày Ban Hành', dataIndex: 'ngayBanHanh', align:'center' },
    { title: 'Trích Yếu', dataIndex: 'trichYeu' },
    {
      title: 'Thuộc Sổ',
      dataIndex: 'soVanBangId',
      align:'center',
      render: (soVanBangId: string) => {
        const so = danhSachSoVanBang.find(s => s.id === soVanBangId);
        return so ? `Sổ năm ${so.nam}` : 'Chưa xác định';
      }
    },
    { 
      title: 'Lượt Tra Cứu',
      align:'center', 
      dataIndex: 'tongLuotTraCuu',
      render: (luot: number) => <strong>{luot} lượt</strong>
    },
  ];

  return (
    <div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Quyết định Tốt nghiệp</h2>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>Thêm Quyết định mới</Button>
      </div>

      <Table dataSource={danhSachQuyetDinh} columns={columns} rowKey="id" locale={{ emptyText: "Chưa có quyết định nào" }} />

      <Modal title="Thêm Quyết định mới" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleAdd}>

          <Form.Item name="soQD" label="Số Quyết định" rules={[{ required: true, message: 'Vui lòng nhập số QĐ' }]}>
            <Input placeholder="Ví dụ: 123/QĐ-ĐH" />
          </Form.Item>
          
          <Form.Item name="ngayBanHanh" label="Ngày ban hành" rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
            <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
          </Form.Item>

          <Form.Item name="trichYeu" label="Trích yếu" rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}>
            <Input.TextArea rows={3} placeholder="Nội dung trích yếu..." />
          </Form.Item>

          <Form.Item name="soVanBangId" label="Chọn Sổ văn bằng lưu trữ" rules={[{ required: true, message: 'Vui lòng chọn sổ' }]}>
            <Select placeholder="Chọn sổ văn bằng...">
              {danhSachSoVanBang.map(so => (
                <Select.Option key={so.id} value={so.id}>Sổ năm {so.nam}</Select.Option>
              ))}
            </Select>
          </Form.Item>

        </Form>
      </Modal>
      
    </div>
  );
};