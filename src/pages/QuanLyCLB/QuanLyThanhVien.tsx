import React, { useState } from 'react';
import { Table, Button, Select, Modal, Form, message, Tag } from 'antd';
import { DonDangKy, CauLacBo } from '@/services/QuanLyCLB/typings'; 



const { Option } = Select;
interface Props {
  danhSachDon: DonDangKy[];
  setDanhSachDon: React.Dispatch<React.SetStateAction<DonDangKy[]>>;
  danhSachCLB: CauLacBo[];
  clubId: string;
}

const QuanLyThanhVien: React.FC<Props> = ({ danhSachDon, setDanhSachDon, danhSachCLB, clubId }) => {
  const danhSachThanhVienCuaCLB = danhSachDon.filter(
    don => don.trangThai === 'Approved' && don.idCLB === clubId
  );
  
  const [danhSachChon, setDanhSachChon] = useState<React.Key[]>([]);
  const [hienThiModalDoiCLB, setHienThiModalDoiCLB] = useState(false);
  const [formDoiCLB] = Form.useForm();

  const layTenCLB = (idCLB: string) => {
    const clb = danhSachCLB.find(c => c.id === idCLB);
    return clb ? clb.tenCLB : 'Không xác định';
  };

  const xuLyDoiCLB = (values: { idClbMoi: string }) => {
    setDanhSachDon(prev => prev.map(don => 
      danhSachChon.includes(don.id) ? { ...don, idCLB: values.idClbMoi } : don
    ));
    message.success(`Đã chuyển thành công ${danhSachChon.length} thành viên sang CLB mới!`);
    setHienThiModalDoiCLB(false);
    setDanhSachChon([]);
    formDoiCLB.resetFields();
  };

  const cotDuLieu = [
    { title: 'Họ Tên', dataIndex: 'hoTen', align: 'center' },
    { title: 'Email', dataIndex: 'email', align: 'center' },
    { title: 'SĐT', dataIndex: 'sdt', align: 'center' },
    { 
      title: 'Câu Lạc Bộ Hiện Tại', 
      dataIndex: 'idCLB',
      align: 'center',
      render: (idCLB: string) => <Tag color="blue">{layTenCLB(idCLB)}</Tag>
    },
    {
      title: 'Thao Tác', align: 'center',
      render: (_: any, record: DonDangKy) => (
        <Button size="small" onClick={() => {
          setDanhSachChon([record.id]);
          setHienThiModalDoiCLB(true);
        }}>Đổi CLB</Button>
      )
    }
  ];

  return (
    <div>

      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
        <Button 
          type="primary" 
          disabled={danhSachChon.length === 0} 
          onClick={() => setHienThiModalDoiCLB(true)}
        >
          Chuyển CLB cho {danhSachChon.length} người đã chọn
        </Button>
      </div>

      <Table 
        rowSelection={{
          selectedRowKeys: danhSachChon,
          onChange: setDanhSachChon,
        }}
        columns={cotDuLieu} 
        dataSource={danhSachThanhVienCuaCLB} 
        rowKey="id" 
        bordered
      />

      <Modal
        title="Đổi Câu Lạc Bộ Cho Thành Viên"
        visible={hienThiModalDoiCLB} 
        onCancel={() => setHienThiModalDoiCLB(false)}
        onOk={() => formDoiCLB.submit()}
        okText="Xác nhận Chuyển"
      >
        <p style={{ fontSize: 16, marginBottom: 20 }}>
          Bạn đang thao tác chuyển CLB cho <strong style={{ color: 'red' }}>{danhSachChon.length}</strong> thành viên.
        </p>

        <Form form={formDoiCLB} layout="vertical" onFinish={xuLyDoiCLB}>

          <Form.Item 
            name="idClbMoi" 
            label="Chọn Câu lạc bộ muốn chuyển đến" 
            rules={[{ required: true, message: 'Vui lòng chọn CLB đích!' }]}
          >
            <Select placeholder="-- Chọn CLB --">
              {danhSachCLB.filter(clb => clb.id !== clubId).map(clb => (
                <Option key={clb.id} value={clb.id}>{clb.tenCLB}</Option>
              ))}
            </Select>
          </Form.Item>

        </Form>

      </Modal>
      
    </div>
  );
};

export default QuanLyThanhVien;