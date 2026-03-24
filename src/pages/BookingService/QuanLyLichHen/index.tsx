import { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, message, Tag } from 'antd';
import moment from 'moment';
import { LichHen, DichVu, NhanVien } from '@/services/BookingService/typings';
import { ListLichHen, ListDichVu, ListNhanVien } from '@/models/mockData';
import useLocalStorage from '@/models/useLocalStorage';



const { Option } = Select;
const QuanLyDatLich = () => {
  const [lichHen, setLichHen] = useLocalStorage('LichHen', ListLichHen);
  const [dichVu] = useLocalStorage('DichVu', ListDichVu);
  const [nhanVien] = useLocalStorage('NhanVien', ListNhanVien);
  
  const [hienThiModal, setHienThiModal] = useState(false);
  const [form] = Form.useForm();

  const xuLyDatLich = (duLieuForm: any) => {
    const batDauMoi = duLieuForm.ngayGio; 
    const ngayDatChung = batDauMoi.format('YYYY-MM-DD');
    const ngayGioDat = batDauMoi.format('YYYY-MM-DDTHH:mm:ss');
   
    const dichVuMoi = dichVu.find((dv: DichVu) => dv.maDichVu === duLieuForm.maDichVu);
    const thoiGianMoi = dichVuMoi ? dichVuMoi.thoiGianThucHien : 0;
    
    const ketThucMoi = moment(batDauMoi).add(thoiGianMoi, 'minutes');

    const checkTrungLich = lichHen.some((lh: LichHen) => {
      if (lh.maNhanVien !== duLieuForm.maNhanVien || lh.trangThai === 'Hủy') return false;

      const dichVuCu = dichVu.find((dv: DichVu) => dv.maDichVu === lh.maDichVu);
      const thoiGianCu = dichVuCu ? dichVuCu.thoiGianThucHien : 0;

      const batDauCu = moment(lh.ngayGio);
      const ketThucCu = moment(lh.ngayGio).add(thoiGianCu, 'minutes');

      const timeGiaoNhau = batDauMoi.isBefore(ketThucCu) && batDauCu.isBefore(ketThucMoi);
      
      return timeGiaoNhau;
    });

    if (checkTrungLich) {
      message.error('Nhân viên này đang vướng một lịch hẹn khác trong khoảng thời gian này!');
      return;
    }

    const nhanVienDuocChon = nhanVien.find((nv: NhanVien) => nv.maNhanVien === duLieuForm.maNhanVien);
    
    if (nhanVienDuocChon) {
      const soLichTrongNgay = lichHen.filter((lh: LichHen) => {
        const laCungNhanVien = lh.maNhanVien === duLieuForm.maNhanVien;
        const laCungNgay = moment(lh.ngayGio).format('YYYY-MM-DD') === ngayDatChung;
        const khongBiHuy = lh.trangThai !== 'Hủy';
        
        return laCungNhanVien && laCungNgay && khongBiHuy;
      }).length;

      if (soLichTrongNgay >= nhanVienDuocChon.gioiHanKhachHang) {
        message.error(`Nhân viên này đã nhận tối đa ${nhanVienDuocChon.gioiHanKhachHang} khách trong ngày ${moment(ngayDatChung).format('DD/MM/YYYY')}!`);
        return;
      }
    }

    const lichHenMoi: LichHen = {
      maLichHen: `LH${Date.now()}`,
      tenKhachHang: duLieuForm.tenKhachHang,
      maDichVu: duLieuForm.maDichVu,
      maNhanVien: duLieuForm.maNhanVien,
      ngayGio: ngayGioDat,
      trangThai: 'Chờ duyệt',
    };

    setLichHen([...lichHen, lichHenMoi]);
    message.success('Đặt lịch thành công!');
    setHienThiModal(false);
    form.resetFields();
  };

  const updateStatus = (maLich: string, trangThaiMoi: LichHen['trangThai']) => {
    const lichMoi = lichHen.map((lh: LichHen) => lh.maLichHen === maLich ? { ...lh, trangThai: trangThaiMoi } : lh);
    setLichHen(lichMoi);
    message.success(`Đã cập nhật trạng thái thành: ${trangThaiMoi}`);
  };

  const listCot = [
    { title: 'Tên khách', dataIndex: 'tenKhachHang', key: 'tenKhachHang', align:'center' },
    { title: 'Ngày giờ', dataIndex: 'ngayGio', key: 'ngayGio', render: (text: string) => moment(text).format('DD/MM/YYYY HH:mm'), align:'center'},
    { 
      title: 'Trạng thái', dataIndex: 'trangThai', key: 'trangThai', align:'center',
      render: (trangThai: string) => {
        let Sac = trangThai === 'Hoàn thành' ? 'green' : trangThai === 'Hủy' ? 'red' : trangThai === 'Xác nhận' ? 'blue' : 'orange';
        return <Tag color={Sac}>{trangThai}</Tag>;
      }
    },
    {
      title: 'Hành động', key: 'hanhDong', align:'center',
      render: (_: any, banGhi: LichHen) => (
        <>
          <Button size="small" onClick={() => updateStatus(banGhi.maLichHen, 'Xác nhận')} style={{ marginRight: 8 }}>Xác nhận</Button>
          <Button size="small" type="primary" onClick={() => updateStatus(banGhi.maLichHen, 'Hoàn thành')} style={{ marginRight: 8 }}>Hoàn thành</Button>
          <Button size="small" danger onClick={() => updateStatus(banGhi.maLichHen, 'Hủy')}>Hủy</Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Quản lý lịch hẹn</h2>
        <Button type="primary" onClick={() => setHienThiModal(true)}>+ Đặt lịch mới</Button>
      </div>

      <Table dataSource={lichHen} columns={listCot} rowKey="maLichHen" />

      <Modal title="Đặt lịch hẹn mới" visible={hienThiModal} onCancel={() => setHienThiModal(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={xuLyDatLich}>
          <Form.Item name="tenKhachHang" label="Tên khách hàng" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
            <Input placeholder="Nhập tên khách hàng" />
          </Form.Item>
          
          <Form.Item name="maDichVu" label="Chọn dịch vụ" rules={[{ required: true }]}>
            <Select placeholder="Chọn dịch vụ">
              {dichVu.map((dv: DichVu) => <Option key={dv.maDichVu} value={dv.maDichVu}>{dv.tenDichVu} - {dv.giaTien}đ</Option>)}
            </Select>
          </Form.Item>

          <Form.Item name="maNhanVien" label="Chọn nhân viên" rules={[{ required: true }]}>
            <Select placeholder="Chọn nhân viên">
              {nhanVien.map((nv: NhanVien) => <Option key={nv.maNhanVien} value={nv.maNhanVien}>{nv.tenNhanVien}</Option>)}
            </Select>
          </Form.Item>

          <Form.Item name="ngayGio" label="Ngày giờ hẹn" rules={[{ required: true }]}>
            <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyDatLich;