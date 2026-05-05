import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DonDangKy, CauLacBo } from '@/services/QuanLyCLB/typings';



interface Props {
  danhSachDon: DonDangKy[];
  danhSachCLB: CauLacBo[];
}

const BaoCaoThongKe: React.FC<Props> = ({ danhSachDon, danhSachCLB }) => {
  const tongSoCLB = danhSachCLB.length;
  const tongPending = danhSachDon.filter(d => d.trangThai === 'Pending').length;
  const tongApproved = danhSachDon.filter(d => d.trangThai === 'Approved').length;
  const tongRejected = danhSachDon.filter(d => d.trangThai === 'Rejected').length;

  const dataBieuDo = danhSachCLB.map(clb => {
    const donCuaCLB = danhSachDon.filter(don => don.idCLB === clb.id);
    return {
      tenCLB: clb.tenCLB,
      Pending: donCuaCLB.filter(d => d.trangThai === 'Pending').length,
      Approved: donCuaCLB.filter(d => d.trangThai === 'Approved').length,
      Rejected: donCuaCLB.filter(d => d.trangThai === 'Rejected').length,
    };
  });

  return (
    <div style={{ padding: '20px', background: '#f0f2f5', borderRadius: '8px' }}>

      <h2 style={{ marginBottom: 20 }}>Tổng quan</h2>
      
      <Row gutter={16} style={{ marginBottom: 30 }}>

        <Col span={6}>
          <Card>
            <Statistic title="Tổng số CLB" value={tongSoCLB} valueStyle={{ color: '#1890ff', fontWeight: 'bold' }} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Đơn Chờ Duyệt (Pending)" value={tongPending} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Thành Viên Mới (Approved)" value={tongApproved} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Đơn Bị Từ Chối (Rejected)" value={tongRejected} valueStyle={{ color: '#f5222d' }} />
          </Card>
        </Col>

      </Row>

      <Card title="Biểu đồ số lượng đơn đăng ký theo từng CLB">

        <div style={{ width: '100%', height: 400 }}>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={dataBieuDo}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tenCLB" />
              <YAxis allowDecimals={false} /> 
              <Tooltip />
              <Legend />
          
              <Bar dataKey="Pending" fill="#faad14" name="Chờ duyệt" />
              <Bar dataKey="Approved" fill="#52c41a" name="Đã duyệt" />
              <Bar dataKey="Rejected" fill="#f5222d" name="Từ chối" />

            </BarChart>
          </ResponsiveContainer>

        </div>

      </Card>
      
    </div>
  );
};

export default BaoCaoThongKe;