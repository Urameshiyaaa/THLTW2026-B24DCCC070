import React, { useState } from 'react';
import { Table, Button, Space, Tag, Modal, Form, Input, message, Drawer, List, Typography, Descriptions } from 'antd';
import dayjs from 'dayjs';
import { DonDangKy, LichSuThaoTac } from '@/services/QuanLyCLB/typings'; 
import EyeOutlined from '@ant-design/icons/lib/icons/EyeOutlined';



interface Props {
  danhSachDon: DonDangKy[];
  setDanhSachDon: React.Dispatch<React.SetStateAction<DonDangKy[]>>;
}

const QuanLyDonDangKy: React.FC<Props> = ({ danhSachDon, setDanhSachDon }) => {
  const [danhSachChon, setDanhSachChon] = useState<React.Key[]>([]);
  const [lichSu, setLichSu] = useState<LichSuThaoTac[]>([]);
  const [hienThiDrawerLichSu, setHienThiDrawerLichSu] = useState(false);
  const [hienThiModalTuChoi, setHienThiModalTuChoi] = useState(false);
  const [idDonDangXuLy, setIdDonDangXuLy] = useState<string[]>([]);
  const [formTuChoi] = Form.useForm();

  const [chiTietDon, setChiTietDon] = useState<DonDangKy | null>(null);
  const [hienThiModalChiTiet, setHienThiModalChiTiet] = useState(false);

  const moModalChiTiet = (don: DonDangKy) => {
    setChiTietDon(don);
    setHienThiModalChiTiet(true);
  };

  const ghiNhanLichSu = (trangThai: 'Approved' | 'Rejected', soLuong: number, lyDo?: string) => {
    const gioHienTai = dayjs().format('HH[h]mm DD/MM/YYYY');
    const noiDung = `Admin đã ${trangThai} ${soLuong} đơn vào lúc ${gioHienTai} ${lyDo ? `- Lý do: ${lyDo}` : ''}`;
    setLichSu(prev => [{ id: Date.now().toString(), noiDung, thoiGian: gioHienTai }, ...prev]);
  };

  const xuLyDuyetDon = (ids: string[]) => {
    setDanhSachDon(prev => prev.map(don => ids.includes(don.id) ? { ...don, trangThai: 'Approved', ghiChu: '' } : don));
    ghiNhanLichSu('Approved', ids.length);
    setDanhSachChon([]);
    message.success(`Đã duyệt ${ids.length} đơn!`);
  };

  const moModalTuChoi = (ids: string[]) => {
    setIdDonDangXuLy(ids);
    formTuChoi.resetFields();
    setHienThiModalTuChoi(true);
  };

  const xacNhanTuChoi = (values: { lyDo: string }) => {
    setDanhSachDon(prev => prev.map(don => 
      idDonDangXuLy.includes(don.id) ? { ...don, trangThai: 'Rejected', ghiChu: values.lyDo } : don
    ));
    ghiNhanLichSu('Rejected', idDonDangXuLy.length, values.lyDo);
    setHienThiModalTuChoi(false);
    setDanhSachChon([]);
    message.warning(`Đã từ chối ${idDonDangXuLy.length} đơn!`);
  };

  const listCot = [
    { title: 'Họ Tên', dataIndex: 'hoTen', align: 'center' },
    { title: 'SĐT', dataIndex: 'sdt', align: 'center' },
    { title: 'Sở Trường', dataIndex: 'soTruong', align: 'center' },
    { 
      title: 'Trạng Thái', 
      dataIndex: 'trangThai',
      align: 'center',
      render: (tt: string) => <Tag color={tt === 'Approved' ? 'green' : tt === 'Rejected' ? 'red' : 'gold'}>{tt.toUpperCase()}</Tag>
    },
    { title: 'Lý do từ chối', dataIndex: 'ghiChu', align: 'center' },
    {
      title: 'Thao Tác', align: 'center',
      render: (_: any, record: DonDangKy) => (
        <Space>
          {record.trangThai === 'Pending' && (
            <>
              <Button size="small" type="primary" onClick={() => xuLyDuyetDon([record.id])}>Duyệt</Button>
              <Button size="small" type="dashed" onClick={() => moModalTuChoi([record.id])}>Từ chối</Button>
            </>
          )}
          <Button size="small" icon={<EyeOutlined />} onClick={() => moModalChiTiet(record)}>Xem chi tiết</Button>
        </Space>
      )
    }
  ];

  return (
    <div>

      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>

        <Space>
          <Button type="primary" disabled={danhSachChon.length === 0} onClick={() => xuLyDuyetDon(danhSachChon as string[])}>
            Duyệt {danhSachChon.length} đơn
          </Button>
          <Button type="dashed" disabled={danhSachChon.length === 0} onClick={() => moModalTuChoi(danhSachChon as string[])}>
            Từ chối {danhSachChon.length} đơn
          </Button>
        </Space>

        <Button onClick={() => setHienThiDrawerLichSu(true)}>Lịch sử thao tác</Button>

      </div>

      <Table 
        rowSelection={{
          selectedRowKeys: danhSachChon,
          onChange: setDanhSachChon,
          getCheckboxProps: (record) => ({ disabled: record.trangThai !== 'Pending' })
        }}
        columns={listCot} 
        dataSource={danhSachDon} 
        rowKey="id" 
        bordered
      />

      <Modal
        title="Xác nhận từ chối đơn"
        visible={hienThiModalTuChoi}
        onCancel={() => setHienThiModalTuChoi(false)}
        onOk={() => formTuChoi.submit()}
        okText="Từ Chối"
        okType="danger"
      >
        <Form form={formTuChoi} layout="vertical" onFinish={xacNhanTuChoi}>

          <Form.Item name="lyDo" label="Lý do từ chối" rules={[{ required: true, message: 'Nhập lý do!' }]}>
            <Input.TextArea rows={4} />
          </Form.Item>

        </Form>
      </Modal>

      <Modal
        title="Chi tiết đơn đăng ký"
        visible={hienThiModalChiTiet}
        onCancel={() => setHienThiModalChiTiet(false)}
        footer={[<Button key="close" onClick={() => setHienThiModalChiTiet(false)}>Đóng</Button>]}
        width={700}
      >
        {chiTietDon && (
          <Descriptions bordered column={2}>

            <Descriptions.Item label="Họ và Tên">{chiTietDon.hoTen}</Descriptions.Item>
            <Descriptions.Item label="Giới tính">{chiTietDon.gioiTinh}</Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">{chiTietDon.sdt}</Descriptions.Item>
            <Descriptions.Item label="Email">{chiTietDon.email}</Descriptions.Item>
            <Descriptions.Item label="Địa chỉ" span={2}>{chiTietDon.diaChi}</Descriptions.Item>
            <Descriptions.Item label="Sở trường" span={2}>{chiTietDon.soTruong}</Descriptions.Item>
            <Descriptions.Item label="CLB Đăng ký (ID)">{chiTietDon.idCLB}</Descriptions.Item>

            <Descriptions.Item label="Trạng thái">
              <Tag color={chiTietDon.trangThai === 'Approved' ? 'green' : chiTietDon.trangThai === 'Rejected' ? 'red' : 'gold'}>
                {chiTietDon.trangThai.toUpperCase()}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label="Lý do tham gia" span={2}>{chiTietDon.lyDoDangKy}</Descriptions.Item>

            {chiTietDon.trangThai === 'Rejected' && (
              <Descriptions.Item label="Lý do bị từ chối" span={2}>
                <span style={{ color: 'red' }}>{chiTietDon.ghiChu}</span>
              </Descriptions.Item>
            )}

          </Descriptions>
        )}
      </Modal>

      <Drawer
        title="Lịch sử thao tác"
        placement="right"
        onClose={() => setHienThiDrawerLichSu(false)}
        visible={hienThiDrawerLichSu}
        width={400}
      >
        <List
          dataSource={lichSu}
          renderItem={(item) => (
            <List.Item>
              <Typography.Text mark>[{item.thoiGian}]</Typography.Text> {item.noiDung}
            </List.Item>
          )}
        />
      </Drawer>
      
    </div>
  );
};

export default QuanLyDonDangKy;