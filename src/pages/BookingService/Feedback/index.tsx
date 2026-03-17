import { useState, useMemo } from 'react';
import { Table, Rate, Input, message, Form, Modal, Select, Button, Card, Col, Row } from 'antd';
import { DanhGia, } from '@/services/BookingService/typings';
import { ListDanhGia, ListLichHen, ListNhanVien } from '@/models/mockData';
import  useLocalStorage  from '@/models/useLocalStorage';



const { Option } = Select;
const Feedback = () => {
  const [danhGia, setDanhGia] = useLocalStorage('DanhGia', ListDanhGia);
  const [nhanVien] = useLocalStorage('NhanVien', ListNhanVien);
  const [lichHen] = useLocalStorage('LichHen', ListLichHen);

  const [openModal, setOpenModal] = useState(false);
  const [form] = Form.useForm();

  const thongKeDiemNV = useMemo(() => {
    return nhanVien.map(nv => {
      const cacDanhGia = danhGia.filter(dg => dg.maNhanVien === nv.maNhanVien);
      const diemTB = cacDanhGia.length ? (cacDanhGia.reduce((sum, dg) => sum + dg.diem, 0) / cacDanhGia.length).toFixed(1) : 0;
      return { ...nv, diemTB, soLuot: cacDanhGia.length };
    });
  }, [danhGia, nhanVien]);

  const userFeedback = (maDanhGia: string, noiDung: string) => {
    setDanhGia(danhGia.map(dg => dg.maDanhGia === maDanhGia ? { ...dg, phanHoiCuaNhanVien: noiDung } : dg));
    message.success('Đã gửi phản hồi!');
  };

  const addFeedBack = (values: any) => {
    const thongTinLich = lichHen.find(lh => lh.maLichHen === values.maLichHen);
    if (!thongTinLich) return;

    const danhGiaMoi: DanhGia = {
      maDanhGia: `DG${Date.now()}`,
      maLichHen: values.maLichHen,
      maNhanVien: thongTinLich.maNhanVien,
      diem: values.diem,
      nhanXet: values.nhanXet,
    };
    setDanhGia([...danhGia, danhGiaMoi]);
    message.success('Cảm ơn bạn đã đánh giá!');
    setOpenModal(false);
    form.resetFields();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Đánh giá từ khách hàng</h2>
        <Button type="primary" onClick={() => setOpenModal(true)}>+ Thêm đánh giá (Khách hàng)</Button>
      </div>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        {thongKeDiemNV.map(nv => (
          <Col span={8} key={nv.maNhanVien}>
            <Card size="small" title={nv.tenNhanVien}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#fa8c16' }}>{nv.diemTB} ⭐</div>
              <div>({nv.soLuot} lượt đánh giá)</div>
            </Card>
          </Col>
        ))}
      </Row>

      <Table dataSource={danhGia} rowKey="maDanhGia" columns={[
        { title: 'Mã Lịch', dataIndex: 'maLichHen', key: 'maLichHen', width: '10%', align:'center' },
        { title: 'Mã NV', dataIndex: 'maNhanVien', key: 'maNhanVien', width: '10%', align:'center' },
        { title: 'Điểm đánh giá', dataIndex: 'diem', key: 'diem', align:'center', render: (diem: number) => <Rate disabled defaultValue={diem} />, width: '15%' },
        { title: 'Nhận xét', dataIndex: 'nhanXet', key: 'nhanXet', width: '30%' },
        { title: 'Nhân viên phản hồi', key: 'phanHoi', render: (_: any, banGhi: DanhGia) => (
            banGhi.phanHoiCuaNhanVien ? (
              <div style={{ padding: 8, background: '#f5f5f5', borderRadius: 4 }}><i>{banGhi.phanHoiCuaNhanVien}</i></div>
            ) : (
              <Input.Search placeholder="Nhập phản hồi..." enterButton="Gửi" onSearch={(giaTri) => userFeedback(banGhi.maDanhGia, giaTri)} />
            )
          )
        }
      ]} />

      <Modal title="Đánh giá dịch vụ" visible={openModal} onCancel={() => setOpenModal(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={addFeedBack}>

          <Form.Item name="maLichHen" label="Chọn lịch hẹn đã hoàn thành" rules={[{ required: true }]}>
            <Select placeholder="Chọn mã lịch hẹn">
              {lichHen.filter(lh => lh.trangThai === 'Hoàn thành').map(lh => (
                <Option key={lh.maLichHen} value={lh.maLichHen}>{lh.maLichHen} - {lh.tenKhachHang}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="diem" label="Đánh giá sao" rules={[{ required: true }]}><Rate /></Form.Item>
          <Form.Item name="nhanXet" label="Nhận xét" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item>

        </Form>
      </Modal>
    </div>
  );
};

export default Feedback;