import React, { useState } from 'react';
import { Table, Button, Space, Input, Modal, Form, DatePicker, Switch, message, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, TeamOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import { CauLacBo, DonDangKy } from '@/services/QuanLyCLB/typings'; 
import QuanLyThanhVien from './QuanLyThanhVien'; 



interface Props {
  danhSachCLB: CauLacBo[];
  setDanhSachCLB: React.Dispatch<React.SetStateAction<CauLacBo[]>>;
  danhSachDon: DonDangKy[]; 
  setDanhSachDon: React.Dispatch<React.SetStateAction<DonDangKy[]>>;
}
const QuanLyCauLacBo: React.FC<Props> = ({ danhSachCLB, setDanhSachCLB, danhSachDon, setDanhSachDon }) => {
  const [keyword, setKeyword] = useState('');
  const [hienThiModal, setHienThiModal] = useState(false);
  const [clbDangSua, setClbDangSua] = useState<CauLacBo | null>(null);
  const [hienThiModalThanhVien, setHienThiModalThanhVien] = useState(false);
  const [clbDangXemThanhVien, setClbDangXemThanhVien] = useState<CauLacBo | null>(null);

  const [form] = Form.useForm();

  const danhSachHienThi = danhSachCLB.filter(clb => 
    clb.tenCLB.toLowerCase().includes(keyword.toLowerCase()) || 
    clb.chuNhiem.toLowerCase().includes(keyword.toLowerCase())
  );

  const xuLyXoa = (id: string) => {
    setDanhSachCLB(prev => prev.filter(item => item.id !== id));
    message.success('Đã xóa câu lạc bộ thành công!');
  };

  const moModalThemSua = (clb?: CauLacBo) => {
    setClbDangSua(clb || null);
    if (clb) {
      let parsedDate = clb.ngayThanhLap 
        ? moment(clb.ngayThanhLap, ['YYYY-MM-DD', 'DD-MM-YYYY']) 
        : null;

      form.setFieldsValue({ ...clb, ngayThanhLap: parsedDate });
    }
    else {
      form.resetFields();
    }
    setHienThiModal(true);
  };

  const moModalXemThanhVien = (clb: CauLacBo) => {
    setClbDangXemThanhVien(clb);
    setHienThiModalThanhVien(true);
  };

  const xuLyLuuCLB = (values: any) => {
    const duLieuMoi: CauLacBo = {
      ...values,
      id: clbDangSua ? clbDangSua.id : Date.now().toString(),
      ngayThanhLap: values.ngayThanhLap.format('YYYY-MM-DD'),
      anhDaiDien: '' 
    };

    if (clbDangSua) {
      setDanhSachCLB(prev => prev.map(item => item.id === clbDangSua.id ? duLieuMoi : item));
      message.success('Cập nhật thành công!');
    } 
    else {
      setDanhSachCLB([duLieuMoi, ...danhSachCLB]);
      message.success('Thêm mới thành công!');
    }
    setHienThiModal(false);
  };

  const listCot: ColumnsType<CauLacBo> = [
    {
      title: 'Ảnh',
      dataIndex: 'anhDaiDien',
      render: (anh) => <img src={anh} alt="avatar" style={{ borderRadius: '50%', width: 40 }} />
    },
    {
      title: 'Tên Câu Lạc Bộ',
      dataIndex: 'tenCLB',
      align: 'center',
      sorter: (a, b) => a.tenCLB.localeCompare(b.tenCLB),
    },
    {
      title: 'Ngày Thành Lập',
      dataIndex: 'ngayThanhLap',
      align: 'center',
      sorter: (a, b) => moment(a.ngayThanhLap).unix() - moment(b.ngayThanhLap).unix(),
      render: (ngay) => ngay ? moment(ngay).format('DD-MM-YYYY') : ''
    },
    {
      title: 'Chủ Nhiệm',
      dataIndex: 'chuNhiem',
      align: 'center',
    },
    {
      title: 'Hoạt Động',
      dataIndex: 'hoatDong',
      align: 'center',
      render: (hoatDong) => <Switch checked={hoatDong} disabled />
    },
    {
      title: 'Thao Tác',
      key: 'thaoTac',
      align: 'center',
      render: (_, record) => (
        <Space size="middle">

          <Button type="text" icon={<EditOutlined />} onClick={() => moModalThemSua(record)}>Sửa</Button>

          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => xuLyXoa(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />}>Xóa</Button>
          </Popconfirm>

          <Button type="link" icon={<TeamOutlined />} onClick={() => moModalXemThanhVien(record)}>Thành viên</Button>

        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Input 
          placeholder="Tìm kiếm CLB..." 
          prefix={<SearchOutlined />} 
          style={{ width: 300 }}
          onChange={e => setKeyword(e.target.value)}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => moModalThemSua()}>Thêm Mới CLB</Button>
      </div>

      <Table columns={listCot} dataSource={danhSachHienThi} rowKey="id" bordered />

      <Modal 
        title={clbDangSua ? "Chỉnh sửa Câu Lạc Bộ" : "Thêm Câu Lạc Bộ"} 
        visible={hienThiModal} 
        onCancel={() => setHienThiModal(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={xuLyLuuCLB}>
          <Form.Item name="tenCLB" label="Tên Câu Lạc Bộ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="chuNhiem" label="Chủ Nhiệm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="ngayThanhLap" label="Ngày Thành Lập" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} format="DD-MM-YYYY" />
          </Form.Item>

          <Form.Item name="moTa" label="Mô tả">
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item name="hoatDong" label="Đang hoạt động" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
        
      </Modal>

      <Modal
        title={`Thành viên - ${clbDangXemThanhVien?.tenCLB || ''}`}
        visible={hienThiModalThanhVien}
        onCancel={() => setHienThiModalThanhVien(false)}
        footer={null} 
        width={1000} 
        destroyOnClose 
      >
        {clbDangXemThanhVien && (
          <QuanLyThanhVien 
            danhSachDon={danhSachDon} 
            setDanhSachDon={setDanhSachDon}
            danhSachCLB={danhSachCLB} 
            clubId={clbDangXemThanhVien.id} 
          />
        )}
      </Modal>

    </div>
  );
};

export default QuanLyCauLacBo;