import { useState, useMemo } from 'react';
import { Card, Col, Row, Statistic, Table, DatePicker, Typography } from 'antd';
import moment from 'moment';
import { ListLichHen, ListDichVu, ListNhanVien } from '@/models/mockData';
import  useLocalStorage from '@/models/useLocalStorage';



const { RangePicker } = DatePicker;
const Statics = () => {
  const [khoangThoiGian, setKhoangThoiGian] = useState<[moment.Moment, moment.Moment] | null>(null);

  const [lichHen] = useLocalStorage('LichHen', ListLichHen);
  const [dichVu] = useLocalStorage('DichVu', ListDichVu);
  const [nhanVien] = useLocalStorage('NhanVien', ListNhanVien);

  const lichDaLoc = useMemo(() => {
    return lichHen.filter(lh => {
      if (lh.trangThai !== 'Hoàn thành') return false;
      if (!khoangThoiGian) return true;
      const ngayLH = moment(lh.ngayGio);
      return ngayLH.isBetween(khoangThoiGian[0], khoangThoiGian[1], 'day', '[]');
    });
  }, [khoangThoiGian, lichHen]);

  const tongSoLichHen = lichDaLoc.length;
  const doanhThuTong = lichDaLoc.reduce((tong, lh) => {
    const dv = dichVu.find(d => d.maDichVu === lh.maDichVu);
    return tong + (dv?.giaTien || 0);
  }, 0);

  const thongKeTheoNgay = useMemo(() => {
    const nhomTheoNgay: Record<string, number> = {};
    lichDaLoc.forEach(lh => {
      const ngay = moment(lh.ngayGio).format('DD/MM/YYYY');
      nhomTheoNgay[ngay] = (nhomTheoNgay[ngay] || 0) + 1;
    });
    return Object.keys(nhomTheoNgay).map(ngay => ({ ngay, soLuong: nhomTheoNgay[ngay] }));
  }, [lichDaLoc]);

  const thongKeDichVu = useMemo(() => {
    return dichVu.map(dv => {
      const lichDungDV = lichDaLoc.filter(lh => lh.maDichVu === dv.maDichVu);
      return {
        maDichVu: dv.maDichVu,
        tenDichVu: dv.tenDichVu,
        soLuotDung: lichDungDV.length,
        doanhThu: lichDungDV.length * dv.giaTien
      };
    });
  }, [lichDaLoc, dichVu]);

  const thongKeNhanVien = useMemo(() => {
    return nhanVien.map(nv => {
      const lichCuaNV = lichDaLoc.filter(lh => lh.maNhanVien === nv.maNhanVien);
      const doanhThuNV = lichCuaNV.reduce((tong, lh) => {
        const dv = dichVu.find(d => d.maDichVu === lh.maDichVu);
        return tong + (dv?.giaTien || 0);
      }, 0);
      return {
        maNhanVien: nv.maNhanVien,
        tenNhanVien: nv.tenNhanVien,
        soLich: lichCuaNV.length,
        doanhThu: doanhThuNV
      };
    });
  }, [lichDaLoc, nhanVien, dichVu]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Thống kê & Báo cáo</h2>
        <RangePicker format="DD/MM/YYYY" onChange={(dates) => setKhoangThoiGian(dates as any)} />
      </div>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card bordered={false} style={{ background: '#f6ffed' }}>
            <Statistic title="Số lịch hẹn đã hoàn thành" value={tongSoLichHen} valueStyle={{ color: '#3f8600' }} />
          </Card>
        </Col>

        <Col span={12}>
          <Card bordered={false} style={{ background: '#fff1f0' }}>
            <Statistic title="Doanh thu ước tính (VNĐ)" value={doanhThuTong} precision={0} valueStyle={{ color: '#cf1322' }} suffix="đ" />
          </Card>
        </Col>
      </Row>

      <Row gutter={24}>
        <Col span={8}>
          <Typography.Title level={5}>Lịch hẹn theo Ngày</Typography.Title>
          <Table dataSource={thongKeTheoNgay} rowKey="ngay" pagination={{ pageSize: 5 }} columns={[
            { title: 'Ngày', dataIndex: 'ngay', align: 'center' },
            { title: 'Số lượng lịch', dataIndex: 'soLuong', align: 'center' }
          ]} />
        </Col>

        <Col span={8}>
          <Typography.Title level={5}>Doanh thu theo Dịch Vụ</Typography.Title>
          <Table dataSource={thongKeDichVu} rowKey="maDichVu" pagination={{ pageSize: 5 }} columns={[
            { title: 'Dịch vụ', dataIndex: 'tenDichVu' },
            { title: 'Lượt dùng', dataIndex: 'soLuotDung', align: 'center' },
            { title: 'Doanh thu', dataIndex: 'doanhThu', align: 'center', render: val => val.toLocaleString() + 'đ' }
          ]} />
        </Col>

        <Col span={8}>
          <Typography.Title level={5}>Doanh thu theo Nhân Viên</Typography.Title>
          <Table dataSource={thongKeNhanVien} rowKey="maNhanVien" pagination={{ pageSize: 5 }} columns={[
            { title: 'Nhân viên', dataIndex: 'tenNhanVien' },
            { title: 'Số lịch', dataIndex: 'soLich', align: 'center' },
            { title: 'Doanh thu', dataIndex: 'doanhThu', align: 'center', render: val => val.toLocaleString() + 'đ' }
          ]} />
        </Col>
      </Row>
    </div>
  );
};

export default Statics;