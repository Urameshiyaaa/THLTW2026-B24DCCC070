import { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, InputNumber } from 'antd';
import { useAppContext } from '@/pages/context/AppContext';


export const QuanLyVanBang = () => {
  const { danhSachVanBang, themVanBang, danhSachQuyetDinh, cauHinhTruong } = useAppContext();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleAdd = (values: any) => {
    const formattedValues = {
      ...values,
      ngaySinh: values.ngaySinh.format('DD-MM-YYYY'),
      thongTinThem: {}
      
    };

    cauHinhTruong.forEach(truong => {
      let giaTri = values[`truong_${truong.id}`];
      if (truong.kieuDuLieu === 'Date' && giaTri) giaTri = giaTri.format('YYYY-MM-DD');
      formattedValues.thongTinThem[truong.id] = giaTri;
      delete formattedValues[`truong_${truong.id}`];
    });

    themVanBang(formattedValues);
    setIsModalVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', align:'center' },
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', align:'center' },
    { title: 'Mã SV', dataIndex: 'maSinhVien', align:'center' },
    { title: 'Họ tên', dataIndex: 'hoTen', align:'center' },
  ];

  const renderInput = (kieuDuLieu: string) => {
    if (kieuDuLieu === 'Number') return <InputNumber style={{ width: '100%' }} />;
    if (kieuDuLieu === 'Date') return <DatePicker style={{ width: '100%' }} format="DD-MM-YYYY" />;
    return <Input />; 
  };

  return (
    <div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Danh sách Văn Bằng Sinh Viên</h2>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>Cấp văn bằng mới</Button>
      </div>

      <Table dataSource={danhSachVanBang} columns={columns} rowKey="id" />

      <Modal title="Cấp văn bằng mới" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleAdd}>

          <Form.Item name="quyetDinhId" label="Quyết định tốt nghiệp" rules={[{ required: true }]}>
            <Select>
              {danhSachQuyetDinh.map(qd => (
                <Select.Option key={qd.id} value={qd.id}>QĐ số: {qd.soQD}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label="Số vào sổ">
            <Input disabled placeholder="Hệ thống tự động cấp theo Sổ văn bằng" />
          </Form.Item>

          <Form.Item name="soHieuVanBang" label="Số hiệu văn bằng" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="maSinhVien" label="Mã sinh viên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="hoTen" label="Họ tên sinh viên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="ngaySinh" label="Ngày sinh" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} format="DD-MM-YYYY" />
          </Form.Item>

          {cauHinhTruong.map(truong => (
            <Form.Item key={truong.id} name={`truong_${truong.id}`} label={truong.tenTruong}>
              {renderInput(truong.kieuDuLieu)}
            </Form.Item>
          ))}
        </Form>
      </Modal>
      
    </div>
  );
};