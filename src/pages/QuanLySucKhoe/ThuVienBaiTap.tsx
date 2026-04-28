import { useState } from 'react';
import { Card, Row, Col, Input, Select, Tag, Button, Modal, Form, Space, Popconfirm, message, Typography, InputNumber } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { mockBaiTap } from '@/services/QuanLySucKhoe/mockData';
import { NhomCo, MucDoKho } from '@/services/QuanLySucKhoe/constant';
import { BaiTap } from '@/services/QuanLySucKhoe/typing';

const { Option } = Select;
const { Text, Paragraph, Title } = Typography;
const ThuVienBaiTap = () => {
  const [data, setData] = useState<BaiTap[]>(mockBaiTap);
  const [search, setSearch] = useState('');
  const [filterNhomCo, setFilterNhomCo] = useState<NhomCo | undefined>(undefined);
  const [filterMucDo, setFilterMucDo] = useState<MucDoKho | undefined>(undefined);

  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [record, setRecord] = useState<BaiTap | null>(null);
  const [form] = Form.useForm();

  const filteredData = data.filter((item) => {
    const searchFilter = item.tenBaiTap.toLowerCase().includes(search.toLowerCase());
    const nhomCoFilter = filterNhomCo ? item.nhomCo === filterNhomCo : true;
    const mucDoFilter = filterMucDo ? item.mucDoKho === filterMucDo : true;
    return searchFilter && nhomCoFilter && mucDoFilter;
  });

  const xoa = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    message.success('Đã xóa bài tập thành công!');
  };

  const openFormModal = (record?: BaiTap, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (record) {
      setRecord(record);
      form.setFieldsValue(record);
    }
    else {
      setRecord(null);
      form.resetFields();
    }
    setShowForm(true);
  };

  const saveForm = () => {
    form.validateFields().then((values) => {
      if (record) {
        setData((prev) =>
          prev.map((item) => (item.id === record.id ? { ...item, ...values } : item))
        );
        message.success('Cập nhật bài tập thành công!');
      }
      else {
        const newRecord: BaiTap = {
          ...values,
          id: Date.now().toString(),
        };
        setData((prev) => [newRecord, ...prev]);
        message.success('Thêm mới bài tập thành công!');
      }
      setShowForm(false);
    });
  };

  const openDetailModal = (record: BaiTap) => {
    setRecord(record);
    setShowDetail(true);
  };

  const mucDoTag = (mucDo: MucDoKho) => {
    let color = '';
    if (mucDo === MucDoKho.De) color = 'green';
    else if (mucDo === MucDoKho.TrungBinh) color = 'gold';
    else if (mucDo === MucDoKho.Kho) color = 'red';
    return <Tag color={color}>{mucDo}</Tag>;
  };

  return (
    <div style={{ padding: 24, minHeight: '100vh', background: '#f0f2f5' }}>
      <Card title="Thư viện bài tập" bordered={false}>
        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <Space wrap>
            <Input
              placeholder="Tìm kiếm tên bài tập..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 250 }}
            />
            <Select
              placeholder="Nhóm cơ"
              allowClear
              value={filterNhomCo}
              onChange={(value) => setFilterNhomCo(value)}
              style={{ width: 150 }}
            >
              {Object.values(NhomCo).map((nhom) => (
                <Option key={nhom} value={nhom}>{nhom}</Option>
              ))}
            </Select>
            <Select
              placeholder="Mức độ khó"
              allowClear
              value={filterMucDo}
              onChange={(value) => setFilterMucDo(value)}
              style={{ width: 150 }}
            >
              {Object.values(MucDoKho).map((muc) => (
                <Option key={muc} value={muc}>{muc}</Option>
              ))}
            </Select>
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => openFormModal()}>
            Thêm bài tập
          </Button>
        </div>

        <Row gutter={[16, 16]}>
          {filteredData.map((item) => (
            <Col xs={24} sm={12} md={8} key={item.id}>
              <Card
                hoverable
                onClick={() => openDetailModal(item)}
                actions={[
                  <Button type="text" icon={<InfoCircleOutlined />} onClick={(e) => { e.stopPropagation(); openDetailModal(item); }}>Chi tiết</Button>,
                  <Button type="text" icon={<EditOutlined />} onClick={(e) => openFormModal(item, e)}>Sửa</Button>,
                  <Popconfirm
                    title="Xóa bài tập này?"
                    onConfirm={(e) => { e?.stopPropagation(); xoa(item.id); }}
                    onCancel={(e) => e?.stopPropagation()}
                    okText="Có"
                    cancelText="Không"
                  >
                    <Button danger type="text" icon={<DeleteOutlined />} onClick={(e) => e.stopPropagation()}>Xóa</Button>
                  </Popconfirm>
                ]}
              >
                <Card.Meta
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text ellipsis style={{ maxWidth: '70%' }}>{item.tenBaiTap}</Text>
                      {mucDoTag(item.mucDoKho)}
                    </div>
                  }
                  description={
                    <div>
                      <p style={{ margin: '8px 0' }}>
                        <Text strong>Nhóm cơ:</Text> <Tag>{item.nhomCo}</Tag>
                      </p>
                      <Paragraph ellipsis={{ rows: 2 }} style={{ minHeight: 44 }}>
                        {item.moTaNgan}
                      </Paragraph>
                      <Text type="secondary">Đốt cháy: {item.caloTrungBinhGio} kcal/giờ</Text>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      <Modal
        title={record && showForm ? 'Sửa bài tập' : 'Thêm bài tập mới'}
        visible={showForm}
        onOk={saveForm}
        onCancel={() => setShowForm(false)}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
        width={600}
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="tenBaiTap"
            label="Tên bài tập"
            rules={[{ required: true, message: 'Vui lòng nhập tên bài tập!' }]}
          >
            <Input placeholder="Ví dụ: Push up" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="nhomCo"
                label="Nhóm cơ tác động"
                rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ!' }]}
              >
                <Select placeholder="Chọn nhóm cơ">
                  {Object.values(NhomCo).map((nhom) => (
                    <Option key={nhom} value={nhom}>{nhom}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="mucDoKho"
                label="Mức độ khó"
                rules={[{ required: true, message: 'Vui lòng chọn mức độ khó!' }]}
              >
                <Select placeholder="Chọn mức độ">
                  {Object.values(MucDoKho).map((muc) => (
                    <Option key={muc} value={muc}>{muc}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="caloTrungBinhGio"
            label="Calo đốt trung bình (kcal/giờ)"
            rules={[{ required: true, message: 'Vui lòng nhập lượng calo!' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="moTaNgan"
            label="Mô tả ngắn"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả ngắn!' }]}
          >
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item
            name="huongDanThucHien"
            label="Hướng dẫn thực hiện"
            rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn!' }]}
          >
            <Input.TextArea rows={6} placeholder="Nhập các bước thực hiện..." />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={
          <Space>
            <Title level={4} style={{ margin: 0 }}>{record?.tenBaiTap}</Title>
            {record && mucDoTag(record.mucDoKho)}
          </Space>
        }
        visible={showDetail}
        onCancel={() => setShowDetail(false)}
        footer={[
          <Button key="close" onClick={() => setShowDetail(false)}>
            Đóng
          </Button>
        ]}
        width={600}
      >
        {record && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <Text strong>Nhóm cơ tác động:</Text> <Tag>{record.nhomCo}</Tag>
            </div>
            <div style={{ marginBottom: 16 }}>
              <Text strong>Calo tiêu thụ trung bình:</Text> <Text type="danger">{record.caloTrungBinhGio} kcal/giờ</Text>
            </div>
            <div style={{ marginBottom: 16 }}>
              <Text strong>Mô tả ngắn:</Text>
              <Paragraph>{record.moTaNgan}</Paragraph>
            </div>
            <div>
              <Text strong>Hướng dẫn thực hiện chi tiết:</Text>
              <div style={{ background: '#fafafa', padding: 16, borderRadius: 8, marginTop: 8, whiteSpace: 'pre-wrap' }}>
                {record.huongDanThucHien}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ThuVienBaiTap;
