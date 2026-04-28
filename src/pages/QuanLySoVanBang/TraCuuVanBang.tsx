import { useState } from 'react';
import { Form, Input, Button, Table, message, Card, Descriptions, Modal, Tag } from 'antd';
import { useAppContext } from '@/pages/context/AppContext';
import { QuyetDinh, VanBang } from '@/services/QuanLySoVanBang/typings';
import { EyeOutlined } from '@ant-design/icons';


export const TraCuuVanBang = () => {
  const { danhSachVanBang, tangLuotTraCuu, danhSachQuyetDinh, cauHinhTruong } = useAppContext();
  const [ketQuaTraCuu, setKetQuaTraCuu] = useState<VanBang[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [form] = Form.useForm();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [vanBangChiTiet, setVanBangChiTiet] = useState<VanBang | null>(null);
  const [quyetDinhChiTiet, setQuyetDinhChiTiet] = useState<QuyetDinh | null>(null);

  const handleSearch = (values: any) => {
    const soThamSoDaNhap = Object.values(values).filter(val => val !== undefined && val !== '').length;

    if (soThamSoDaNhap < 2) {
      message.error("Vui lòng nhập ít nhất 2 tham số để tra cứu!");
      return;
    }

    const ketQua = danhSachVanBang.filter(vb => {
      let isMatch = true;
      if (values.soHieuVanBang && vb.soHieuVanBang !== values.soHieuVanBang) isMatch = false;
      if (values.soVaoSo && vb.soVaoSo.toString() !== values.soVaoSo) isMatch = false;
      if (values.maSinhVien && vb.maSinhVien !== values.maSinhVien) isMatch = false;
      if (values.hoTen && !vb.hoTen.toLowerCase().includes(values.hoTen.toLowerCase())) isMatch = false;
      if (values.ngaySinh && vb.ngaySinh !== values.ngaySinh) isMatch = false;
      return isMatch;
    });

    setKetQuaTraCuu(ketQua);
    setHasSearched(true);
  };

  const xemChiTiet = (record: VanBang) => {
    tangLuotTraCuu(record.quyetDinhId);

    const qd = danhSachQuyetDinh.find(item => item.id === record.quyetDinhId) || null;
    
    setVanBangChiTiet(record);
    setQuyetDinhChiTiet(qd);
    setIsModalVisible(true);
  };

  const dongModal = () => {
    setIsModalVisible(false);
    setVanBangChiTiet(null);
    setQuyetDinhChiTiet(null);
  };

  const columns = [
    { title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', align:'center' },
    { title: 'Họ tên', dataIndex: 'hoTen', align:'center' },
    { title: 'Mã SV', dataIndex: 'maSinhVien', align:'center' },
    { 
      title: 'Hành động', align:'center',
      render: (_: any, record: VanBang) => (
        <Button type="link" icon={<EyeOutlined/>} size="small" onClick={() => xemChiTiet(record)}>
          Xem chi tiết
        </Button>
      )
    }
  ];

  return (
    <Card title="Cổng tra cứu Văn bằng Tốt nghiệp">
      <Form form={form} layout="inline" onFinish={handleSearch} style={{ gap: 10, marginBottom: 20 }}>

        <Form.Item name="soHieuVanBang"><Input placeholder="Số hiệu văn bằng" /></Form.Item>
        <Form.Item name="soVaoSo"><Input placeholder="Số vào sổ" /></Form.Item>
        <Form.Item name="maSinhVien"><Input placeholder="Mã sinh viên" /></Form.Item>
        <Form.Item name="hoTen"><Input placeholder="Họ tên" /></Form.Item>
        <Form.Item name="ngaySinh"><Input placeholder="Ngày sinh" /></Form.Item>
        
        <Form.Item>
          <Button type="primary" htmlType="submit">Tra cứu ngay</Button>
        </Form.Item>

      </Form>

      {hasSearched && (
        <Table dataSource={ketQuaTraCuu} columns={columns} rowKey="id" locale={{ emptyText: "Không tìm thấy văn bằng phù hợp" }}/>
      )}

      <Modal
        title="Thông tin chi tiết Văn bằng"
        visible={isModalVisible}
        onCancel={dongModal}
        footer={[
          <Button key="dong" type="primary" onClick={dongModal}>Đóng</Button>
        ]}
        width={700}
      >
        {vanBangChiTiet && (
          <>
            <Descriptions title="Thông tin Sinh viên & Văn bằng" bordered column={2} size="small" style={{ marginBottom: 20 }}>

              <Descriptions.Item label="Họ và tên"><strong>{vanBangChiTiet.hoTen}</strong></Descriptions.Item>
              <Descriptions.Item label="Mã sinh viên">{vanBangChiTiet.maSinhVien}</Descriptions.Item>
              <Descriptions.Item label="Ngày sinh">{vanBangChiTiet.ngaySinh}</Descriptions.Item>
              <Descriptions.Item label="Số hiệu VB"><Tag color="blue">{vanBangChiTiet.soHieuVanBang}</Tag></Descriptions.Item>
              <Descriptions.Item label="Số vào sổ">{vanBangChiTiet.soVaoSo}</Descriptions.Item>

              {cauHinhTruong.map(truong => (
                <Descriptions.Item key={truong.id} label={truong.tenTruong}>
                  {vanBangChiTiet.thongTinThem?.[truong.id] || <em>Chưa cập nhật</em>}
                </Descriptions.Item>
              ))}

            </Descriptions>

            {quyetDinhChiTiet ? (
              <Descriptions title="Căn cứ Quyết định Tốt nghiệp" bordered column={1} size="small">
                <Descriptions.Item label="Số Quyết định"><strong>{quyetDinhChiTiet.soQD}</strong></Descriptions.Item>
                <Descriptions.Item label="Ngày ban hành">{quyetDinhChiTiet.ngayBanHanh}</Descriptions.Item>
                <Descriptions.Item label="Trích yếu">{quyetDinhChiTiet.trichYeu}</Descriptions.Item>
              </Descriptions>
            ) : (
              <p style={{ color: 'red' }}>Không tìm thấy thông tin Quyết định tốt nghiệp!</p>
            )}
          </>
        )}
      </Modal>
    </Card>
  );
};