import React, { useState } from 'react';
import { Table, Form, Select, Button, Tag } from 'antd';
import { CauHoi, } from '@/services/QuanLyNganHangCauHoiTuLuan/typings';
import { danhSachMonHoc, danhSachKhoiKienThuc, danhSachCauHoiMau } from '@/models/mockData';



const QuanLyCauHoi: React.FC = () => {
  const [danhSachCauHoi, setDanhSachCauHoi] = useState<CauHoi[]>(danhSachCauHoiMau);
  const [form] = Form.useForm();

  const Search = (filters: any) => {
    let ketQua = danhSachCauHoiMau;
    if (filters.idMonHoc) ketQua = ketQua.filter(c => c.idMonHoc === filters.idMonHoc);
    if (filters.mucDo) ketQua = ketQua.filter(c => c.mucDo === filters.mucDo);
    if (filters.idKhoiKienThuc) ketQua = ketQua.filter(c => c.idKhoiKienThuc === filters.idKhoiKienThuc);
    setDanhSachCauHoi(ketQua);
  };

  const listCot = [
    { title: 'Mã câu hỏi', dataIndex: 'maCauHoi', key: 'maCauHoi', align:'center' },
    { title: 'Nội dung', dataIndex: 'noiDung', key: 'noiDung', },
    { 
      title: 'Mức độ', 
      dataIndex: 'mucDo', 
      key: 'mucDo',
      align:'center',
      render: (values: string) => {
        const color = values === 'Dễ' ? 'green' : values === 'Trung bình' ? 'blue' : values === 'Khó' ? 'orange' : 'red';
        return <Tag color={color}>{values}</Tag>;
      }
    },
  ];

  return (
    <div>
      <h2>Quản lý Ngân hàng Câu hỏi</h2>
      <Form form={form} layout="inline" onFinish={Search} style={{ marginBottom: 20 }}>

        <Form.Item name="idMonHoc" label="Môn học">
          <Select placeholder="Chọn môn" allowClear style={{ width: 150 }}>
            {danhSachMonHoc.map(m => <Select.Option key={m.id} value={m.id}>{m.tenMon}</Select.Option>)}
          </Select>
        </Form.Item>

        <Form.Item name="mucDo" label="Mức độ">
          <Select placeholder="Chọn mức độ" allowClear style={{ width: 120 }}>
            {['Dễ', 'Trung bình', 'Khó', 'Rất khó'].map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
          </Select>
        </Form.Item>

        <Form.Item name="idKhoiKienThuc" label="Khối kiến thức">
          <Select placeholder="Chọn khối" allowClear style={{ width: 150 }}>
            {danhSachKhoiKienThuc.map(k => <Select.Option key={k.id} value={k.id}>{k.tenKhoi}</Select.Option>)}
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">Tìm kiếm</Button>
        </Form.Item>

      </Form>

      <Table dataSource={danhSachCauHoi} columns={listCot} rowKey="id" />

    </div>
  );
};

export default QuanLyCauHoi;