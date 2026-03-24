import { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Tabs, message, Popconfirm, Space } from 'antd';
import { NhanVien, DichVu } from '@/services/BookingService/typings';
import { ListNhanVien, ListDichVu } from '@/models/mockData';
import  useLocalStorage from '@/models/useLocalStorage';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';



const QuanLyNhanVienDichVu = () => {
  const [formNV] = Form.useForm();
  const [formDV] = Form.useForm();
  
  const [nhanVien, setNhanVien] = useLocalStorage('NhanVien', ListNhanVien);
  const [dichVu, setDichVu] = useLocalStorage('DichVu', ListDichVu);

  const [modalNV, setModalNV] = useState<{ hienThi: boolean; dangSua: NhanVien | null }>({ hienThi: false, dangSua: null });
  const [modalDV, setModalDV] = useState<{ hienThi: boolean; dangSua: DichVu | null }>({ hienThi: false, dangSua: null });


  const moModalNhanVien = (banGhi?: NhanVien) => {
    if (banGhi) {
      formNV.setFieldsValue(banGhi);
      setModalNV({ hienThi: true, dangSua: banGhi });
    } 
    else {
      formNV.resetFields();
      setModalNV({ hienThi: true, dangSua: null });
    }
  };

  const xuLyLuuNhanVien = (giaTri: any) => {
    if (modalNV.dangSua) {
      setNhanVien(nhanVien.map(nv => nv.maNhanVien === modalNV.dangSua!.maNhanVien ? { ...nv, ...giaTri } : nv));
      message.success('Cập nhật nhân viên thành công!');
    } 
    else {
      setNhanVien([...nhanVien, { maNhanVien: `NV${Date.now()}`, diemDanhGiaTrungBinh: 5, ...giaTri }]);
      message.success('Thêm nhân viên thành công!');
    }
    setModalNV({ hienThi: false, dangSua: null });
  };

  const xoaNhanVien = (id: string) => {
    setNhanVien(nhanVien.filter(nv => nv.maNhanVien !== id));
    message.success('Đã xóa nhân viên!');
  };

  const moModalDichVu = (banGhi?: DichVu) => {
    if (banGhi) {
      formDV.setFieldsValue(banGhi);
      setModalDV({ hienThi: true, dangSua: banGhi });
    } 
    else {
      formDV.resetFields();
      setModalDV({ hienThi: true, dangSua: null });
    }
  };

  const xuLyLuuDichVu = (giaTri: any) => {
    if (modalDV.dangSua) {
      setDichVu(dichVu.map(dv => dv.maDichVu === modalDV.dangSua!.maDichVu ? { ...dv, ...giaTri } : dv));
      message.success('Cập nhật dịch vụ thành công!');
    } 
    else {
      setDichVu([...dichVu, { maDichVu: `DV${Date.now()}`, ...giaTri }]);
      message.success('Thêm dịch vụ thành công!');
    }
    setModalDV({ hienThi: false, dangSua: null });
  };

  const xoaDichVu = (id: string) => {
    setDichVu(dichVu.filter(dv => dv.maDichVu !== id));
    message.success('Đã xóa dịch vụ!');
  };

  return (
    <div>
      <h2>Quản lý Nhân viên & Dịch vụ</h2>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Nhân viên" key="1">
          <Button type="primary" onClick={() => moModalNhanVien()} style={{ marginBottom: 16 }}>+ Thêm Nhân Viên</Button>

          <Table dataSource={nhanVien} rowKey="maNhanVien" columns={[
            { title: 'Mã NV', dataIndex: 'maNhanVien', align:'center' },
            { title: 'Tên Nhân viên', dataIndex: 'tenNhanVien', align:'center' },
            { title: 'Lịch làm việc', dataIndex: 'lichLamViec', align:'center' },
            { title: 'Khách tối đa/ngày', dataIndex: 'gioiHanKhachHang', align:'center' },
            { title: 'Hành động', align:'center', render: (_, record) => (
                <Space>
                  <Button type="link" icon={<EditOutlined/>} onClick={() => moModalNhanVien(record)}>Sửa</Button>
                  <Popconfirm title="Xóa nhân viên này?" onConfirm={() => xoaNhanVien(record.maNhanVien)}>
                    <Button danger type="link" icon={<DeleteOutlined/>}>Xóa</Button>
                  </Popconfirm>
                </Space>
              )}
          ]} />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Dịch vụ" key="2">
          <Button type="primary" onClick={() => moModalDichVu()} style={{ marginBottom: 16 }}>+ Thêm Dịch Vụ</Button>
          <Table dataSource={dichVu} rowKey="maDichVu" columns={[
            { title: 'Mã DV', dataIndex: 'maDichVu',align:'center' },
            { title: 'Tên Dịch vụ', dataIndex: 'tenDichVu' },
            { title: 'Giá tiền (VNĐ)', dataIndex: 'giaTien', align:'center', render: (gia) => gia.toLocaleString() },
            { title: 'Thời gian (Phút)', dataIndex: 'thoiGianThucHien', align:'center' },
            { title: 'Hành động', align:'center', render: (_, record) => (
                <Space>
                  <Button type="link" icon={<EditOutlined/>} onClick={() => moModalDichVu(record)}>Sửa</Button>
                  <Popconfirm title="Xóa dịch vụ này?" onConfirm={() => xoaDichVu(record.maDichVu)}>
                    <Button danger type="link" icon={<DeleteOutlined/>}>Xóa</Button>
                  </Popconfirm>
                </Space>
              )}
          ]} />
        </Tabs.TabPane>
      </Tabs>

      <Modal title={modalNV.dangSua ? "Sửa Nhân Viên" : "Thêm Nhân Viên"} visible={modalNV.hienThi} onCancel={() => setModalNV({ hienThi: false, dangSua: null })} onOk={() => formNV.submit()}>
        <Form form={formNV} layout="vertical" onFinish={xuLyLuuNhanVien}>
          <Form.Item name="tenNhanVien" label="Tên nhân viên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="lichLamViec" label="Lịch làm việc (VD: 9h-17h T2-T6)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="gioiHanKhachHang" label="Giới hạn khách / ngày" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>

      <Modal title={modalDV.dangSua ? "Sửa Dịch Vụ" : "Thêm Dịch Vụ"} visible={modalDV.hienThi} onCancel={() => setModalDV({ hienThi: false, dangSua: null })} onOk={() => formDV.submit()}>
        <Form form={formDV} layout="vertical" onFinish={xuLyLuuDichVu}>
          <Form.Item name="tenDichVu" label="Tên dịch vụ" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="giaTien" label="Giá tiền (VNĐ)" rules={[{ required: true }]}><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="thoiGianThucHien" label="Thời gian thực hiện (Phút)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyNhanVienDichVu;