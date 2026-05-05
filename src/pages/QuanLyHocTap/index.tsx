import React from 'react';
import { Card, Tabs, Typography } from 'antd';
import QuanLyMonHoc from './QuanLyMonHoc';
import QuanLyTienDo from './QuanLyTienDo';
import QuanLyMucTieu from './QuanLyMucTieu';
import { useModel } from 'umi';



const { Title } = Typography;
const { TabPane } = Tabs;

const AppTheoDoiHocTap: React.FC = () => {
  const { danhSachMonHoc, setDanhSachMonHoc, danhSachBuoiHoc, setDanhSachBuoiHoc,danhSachMucTieu, setDanhSachMucTieu } = useModel('quanlyhoctap');

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Card bordered={false} className="shadow-sm">
        <Title level={3} style={{ textAlign: 'center', marginBottom: '24px' }}>Ứng dụng Theo Dõi Học Tập</Title>
       <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="Danh mục Môn học" key="1">
            <QuanLyMonHoc 
              danhSachMonHoc={danhSachMonHoc} 
              setDanhSachMonHoc={setDanhSachMonHoc} 
            />
          </TabPane>

          <TabPane tab="Quản lý Tiến độ" key="2">
            <QuanLyTienDo 
              danhSachBuoiHoc={danhSachBuoiHoc} 
              setDanhSachBuoiHoc={setDanhSachBuoiHoc} 
              danhSachMonHoc={danhSachMonHoc} 
            />
          </TabPane>
          
          <TabPane tab="Mục tiêu hàng tháng" key="3">
            <QuanLyMucTieu 
              danhSachMucTieu={danhSachMucTieu} 
              setDanhSachMucTieu={setDanhSachMucTieu} 
              danhSachBuoiHoc={danhSachBuoiHoc} 
              danhSachMonHoc={danhSachMonHoc} 
            />
          </TabPane>
          
        </Tabs>
      </Card>
    </div>
  );
};

export default AppTheoDoiHocTap;