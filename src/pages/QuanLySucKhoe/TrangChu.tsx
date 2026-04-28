import { Card, Row, Col, Statistic, Timeline, Typography } from 'antd';
import { FireOutlined, CalendarOutlined, TrophyOutlined, AimOutlined } from '@ant-design/icons';
import { mockBuoiTap, mockChiSoSucKhoe, mockMucTieu } from '@/services/QuanLySucKhoe/mockData';
import { TrangThaiBuoiTap } from '@/services/QuanLySucKhoe/constant';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, } from 'recharts';
import moment from 'moment';

const { Title } = Typography;
const TrangChu = () => {
  const tongBuoiTapThang = mockBuoiTap.filter((b) => moment(b.ngayTap).isSame(moment(), 'month') && b.trangThai === TrangThaiBuoiTap.HoanThanh).length;

  const tongCaloDot = mockBuoiTap.reduce((sum, current) => {
    return current.trangThai === TrangThaiBuoiTap.HoanThanh ? sum + current.calo : sum;
  }, 0);

  const tinhStreak = () => {
    const ngayHoanThanh = [...new Set(mockBuoiTap
      .filter(b => b.trangThai === TrangThaiBuoiTap.HoanThanh)
      .map(b => b.ngayTap))]
      .sort((a, b) => moment(a).diff(moment(b)));

    if (ngayHoanThanh.length === 0) return 0;

    let chuoiMax = 1;
    let chuoiHienTai = 1;

    for (let i = 1; i < ngayHoanThanh.length; i++) {
      const ngayTruoc = moment(ngayHoanThanh[i - 1]);
      const ngayNay = moment(ngayHoanThanh[i]);

      if (ngayNay.diff(ngayTruoc, 'days') === 1) {
        chuoiHienTai++;
      } 
      else {
        chuoiMax = Math.max(chuoiMax, chuoiHienTai);
        chuoiHienTai = 1;
      }
    }

    return Math.max(chuoiMax, chuoiHienTai);
  };

  const streak = tinhStreak();

  const percentComplete = mockMucTieu.length > 0 
    ? Math.round(mockMucTieu.reduce((sum, m) => {
        const ratio = m.giaTriHienTai / m.giaTriMucTieu;
        return sum + (ratio > 1 ? 1 : ratio);
      }, 0) / mockMucTieu.length * 100)
    : 0;

  const weeklyData = [
    { name: 'Tuần 1', soBuoi: 2 },
    { name: 'Tuần 2', soBuoi: 3 },
    { name: 'Tuần 3', soBuoi: 4 },
    { name: 'Tuần 4', soBuoi: tongBuoiTapThang - 9 > 0 ? tongBuoiTapThang - 9 : 1 },
  ];

  const weightData = mockChiSoSucKhoe.map((chiSo) => ({
    ngay: moment(chiSo.ngay).format('DD/MM'),
    canNang: chiSo.canNang,
  })).reverse();

  return (
    <div style={{ padding: 24, minHeight: '100vh', background: '#f0f2f5' }}>
      <Title level={2}>Quản lý Sức khỏe</Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Tổng buổi tập (Tháng)"
              value={tongBuoiTapThang}
              prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
              suffix="buổi"
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Tổng Calo đã đốt"
              value={tongCaloDot}
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              suffix="kcal"
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Chuỗi ngày tập (Streak)"
              value={streak}
              prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
              suffix="ngày"
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Mục tiêu hoàn thành"
              value={percentComplete}
              prefix={<AimOutlined style={{ color: '#52c41a' }} />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Row gutter={[16, 16]}>

            <Col span={24}>
              <Card title="Số buổi tập trong tháng">
                <div style={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <RechartsTooltip />
                      <Bar dataKey="soBuoi" fill="#1890ff" name="Số buổi tập" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </Col>
            
            <Col span={24}>
              <Card title="Sự thay đổi cân nặng theo thời gian">
                <div style={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weightData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="ngay" />
                      <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                      <RechartsTooltip />
                      <Line type="monotone" dataKey="canNang" stroke="#52c41a" activeDot={{ r: 8 }} name="Cân nặng (kg)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </Col>

          </Row>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="5 buổi tập gần nhất">
            <Timeline>
              {mockBuoiTap.slice(0, 5).map((buoiTap) => (
                <Timeline.Item
                  key={buoiTap.id}
                  color={buoiTap.trangThai === TrangThaiBuoiTap.HoanThanh ? 'green' : 'red'}
                >
                  <p style={{ fontWeight: 'bold', margin: 0 }}>{moment(buoiTap.ngayTap).format('DD/MM/YYYY')} - {buoiTap.loaiBaiTap}</p>
                  <p style={{ margin: 0 }}>Thời lượng: {buoiTap.thoiLuong} phút</p>
                  <p style={{ margin: 0, color: '#8c8c8c' }}>{buoiTap.ghiChu}</p>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>
        
      </Row>
    </div>
  );
};

export default TrangChu;
