import { useState } from 'react';
import { Card, Button, Segmented, Row, Col, Progress, InputNumber, Tag, Popconfirm, Drawer, Form, Input, Select, DatePicker, message, Typography, Space } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { mockMucTieu } from '@/services/QuanLySucKhoe/mockData';
import { LoaiMucTieu, TrangThaiMucTieu } from '@/services/QuanLySucKhoe/constant';
import { MucTieu } from '@/services/QuanLySucKhoe/typing';
import moment from 'moment';

const { Option } = Select;
const { Text } = Typography;
const QuanLyMucTieu = () => {
  const [data, setData] = useState<MucTieu[]>(mockMucTieu);
  const [filterStatus, setFilterStatus] = useState<string>('Tất cả');
  const [showDrawer, setShowDrawer] = useState(false);
  const [form] = Form.useForm();

  const filteredData = data.filter((item) => {
    if (filterStatus === 'Tất cả') return true;
    return item.trangThai === filterStatus;
  });

  const xoa = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    message.success('Đã xóa mục tiêu thành công!');
  };

  const updateProgress = (id: string, newValue: number) => {
    setData((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          let newStatus = item.trangThai;
          if (newValue >= item.giaTriMucTieu && item.trangThai === TrangThaiMucTieu.DangThucHien) {
            newStatus = TrangThaiMucTieu.DaDat;
            message.success(`Chúc mừng! Bạn đã đạt mục tiêu: ${item.tenMucTieu}`);
          }
          else if (newValue < item.giaTriMucTieu && item.trangThai === TrangThaiMucTieu.DaDat) {
            newStatus = TrangThaiMucTieu.DangThucHien;
          }
          return { ...item, giaTriHienTai: newValue, trangThai: newStatus };
        }
        return item;
      })
    );
  };

  const openDrawer = () => {
    form.resetFields();
    form.setFieldsValue({
      trangThai: TrangThaiMucTieu.DangThucHien,
      giaTriHienTai: 0,
    });
    setShowDrawer(true);
  };

  const luu = () => {
    form.validateFields().then((values) => {
      const newRecord: MucTieu = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
        id: Date.now().toString(),
      };
      setData((prev) => [newRecord, ...prev]);
      message.success('Thêm mới mục tiêu thành công!');
      setShowDrawer(false);
    });
  };

  const statusTag = (status: TrangThaiMucTieu) => {
    switch (status) {
      case TrangThaiMucTieu.DangThucHien:
        return <Tag color="processing">Đang thực hiện</Tag>;
      case TrangThaiMucTieu.DaDat:
        return <Tag color="success">Đã đạt</Tag>;
      case TrangThaiMucTieu.DaHuy:
        return <Tag color="error">Đã hủy</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
  };

  return (
    <div style={{ padding: 24, minHeight: '100vh', background: '#f0f2f5' }}>
      <Card title="Quản lý mục tiêu" bordered={false}>
        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <Segmented
            options={['Tất cả', ...Object.values(TrangThaiMucTieu)]}
            value={filterStatus}
            onChange={(value) => setFilterStatus(value as string)}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openDrawer}>
            Thêm mục tiêu
          </Button>
        </div>

        <Row gutter={[16, 16]}>
          {filteredData.map((item) => {
            const percent = Math.round((item.giaTriHienTai / item.giaTriMucTieu) * 100);

            return (
              <Col xs={24} sm={12} md={8} xl={6} key={item.id}>
                <Card
                  hoverable
                  title={item.tenMucTieu}
                  extra={statusTag(item.trangThai)}
                  actions={[
                    <Popconfirm
                      title="Bạn có chắc chắn muốn xóa mục tiêu này?"
                      onConfirm={() => xoa(item.id)}
                      okText="Có"
                      cancelText="Không"
                    >
                      <Button danger type="text" icon={<DeleteOutlined />}>Xóa</Button>
                    </Popconfirm>
                  ]}
                >
                  <p><strong>Loại:</strong> {item.loaiMucTieu}</p>
                  <p><strong>Deadline:</strong> {moment(item.deadline).format('DD/MM/YYYY')}</p>

                  <div style={{ marginBottom: 16 }}>
                    <Text strong>Tiến độ:</Text>
                    <Progress percent={percent > 100 ? 100 : percent} status={percent >= 100 ? 'success' : 'active'} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text>Cập nhật hiện tại:</Text>
                    <InputNumber
                      min={0}
                      value={item.giaTriHienTai}
                      onChange={(val) => {
                        if (val !== null) updateProgress(item.id, val);
                      }}
                      style={{ width: '40%' }}
                    />
                  </div>
                  <div style={{ textAlign: 'right', marginTop: 4 }}>
                    <Text type="secondary">Mục tiêu: {item.giaTriMucTieu}</Text>
                  </div>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Card>

      <Drawer
        title="Thêm mục tiêu mới"
        width={400}
        onClose={() => setShowDrawer(false)}
        visible={showDrawer}
        extra={
          <Space>
            <Button onClick={() => setShowDrawer(false)}>Hủy</Button>
            <Button onClick={luu} type="primary">
              Lưu
            </Button>
          </Space>
        }
      >
        <Form
          form={form}
          layout="vertical"
          preserve={false}
          onFinish={luu}
        >
          <Form.Item
            name="tenMucTieu"
            label="Tên mục tiêu"
            rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu!' }]}
          >
            <Input placeholder="Ví dụ: unlock full planche" />
          </Form.Item>

          <Form.Item
            name="loaiMucTieu"
            label="Loại mục tiêu"
            rules={[{ required: true, message: 'Vui lòng chọn loại mục tiêu!' }]}
          >
            <Select placeholder="Chọn loại mục tiêu">
              {Object.values(LoaiMucTieu).map((loai) => (
                <Option key={loai} value={loai}>{loai}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="giaTriMucTieu"
            label="Giá trị mục tiêu"
            rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu!' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="giaTriHienTai"
            label="Giá trị hiện tại"
            rules={[{ required: true, message: 'Vui lòng nhập giá trị hiện tại!' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="deadline"
            label="Deadline"
            rules={[{ required: true, message: 'Vui lòng chọn hạn chót!' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item
            name="trangThai"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
          >
            <Select>
              {Object.values(TrangThaiMucTieu).map((tt) => (
                <Option key={tt} value={tt}>{tt}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginTop: 24 }}>
            <Button type="primary" onClick={luu} block size="large" icon={<PlusOutlined />}>
              Thêm mới
            </Button>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default QuanLyMucTieu;
