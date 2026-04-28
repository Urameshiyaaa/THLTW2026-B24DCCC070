import { useState } from 'react';
import { Card, Table, Button, Input, Select, DatePicker, Space, Tag, Popconfirm, Modal, Form, InputNumber, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { mockBuoiTap } from '@/services/QuanLySucKhoe/mockData';
import { BuoiTap } from '@/services/QuanLySucKhoe/typing';
import { LoaiBaiTap, TrangThaiBuoiTap } from '@/services/QuanLySucKhoe/constant';
import moment from 'moment';

const { RangePicker } = DatePicker;
const { Option } = Select;
const NhatKyTapLuyen = () => {
  const [data, setData] = useState<BuoiTap[]>(mockBuoiTap);
  const [search, setSearch] = useState('');
  const [filterLoai, setFilterLoai] = useState<LoaiBaiTap | undefined>(undefined);
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [editRecord, setEditRecord] = useState<BuoiTap | null>(null);
  const [form] = Form.useForm();

  const filteredData = data.filter((item) => {
    const searchFilter = item.ghiChu?.toLowerCase().includes(search.toLowerCase()) || item.loaiBaiTap.toLowerCase().includes(search.toLowerCase());
    const loaiFilter = filterLoai ? item.loaiBaiTap === filterLoai : true;
    const dateFilter = dateRange
      ? moment(item.ngayTap).isBetween(dateRange[0], dateRange[1], 'day', '[]')
      : true;
    return searchFilter && loaiFilter && dateFilter;
  });

  const xoa = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    message.success('Đã xóa buổi tập thành công!');
  };

  const openModal = (record?: BuoiTap) => {
    if (record) {
      setEditRecord(record);
      form.setFieldsValue({
        ...record,
        ngayTap: moment(record.ngayTap),
      });
    }
    else {
      setEditRecord(null);
      form.resetFields();
      form.setFieldsValue({
        ngayTap: moment(),
        trangThai: TrangThaiBuoiTap.HoanThanh,
      });
    }
    setShowModal(true);
  };

  const luu = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        ngayTap: values.ngayTap.format('YYYY-MM-DD'),
      };

      if (editRecord) {
        setData((prev) =>
          prev.map((item) => (item.id === editRecord.id ? { ...item, ...formattedValues } : item))
        );
        message.success('Cập nhật buổi tập thành công!');
      } 
      else {
        const newRecord: BuoiTap = {
          ...formattedValues,
          id: Date.now().toString(),
        };
        setData((prev) => [newRecord, ...prev]);
        message.success('Thêm mới buổi tập thành công!');
      }
      setShowModal(false);
    });
  };

  const listCot = [
    {
      title: 'Ngày',
      dataIndex: 'ngayTap',
      key: 'ngayTap',
      render: (text: string) => moment(text).format('DD/MM/YYYY'),
      sorter: (a: BuoiTap, b: BuoiTap) => moment(a.ngayTap).valueOf() - moment(b.ngayTap).valueOf(),
    },
    {
      title: 'Loại bài tập',
      dataIndex: 'loaiBaiTap',
      key: 'loaiBaiTap',
      align:'center'
    },
    {
      title: 'Thời lượng (phút)',
      dataIndex: 'thoiLuong',
      key: 'thoiLuong',
      align:'center'
    },
    {
      title: 'Calo đốt',
      dataIndex: 'calo',
      key: 'calo',
      align:'center'
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      key: 'ghiChu',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      align:'center',
      render: (trangThai: TrangThaiBuoiTap) => (
        <Tag color={trangThai === TrangThaiBuoiTap.HoanThanh ? 'success' : 'error'}>
          {trangThai}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      align:'center',
      render: (_, record: BuoiTap) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => openModal(record)} />
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa buổi tập này?"
            onConfirm={() => xoa(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, minHeight: '100vh', background: '#f0f2f5' }}>
      <Card title="Nhật ký tập luyện" bordered={false}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <Space wrap>
            <Input
              placeholder="Tìm kiếm theo ghi chú / loại bài..."
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 250 }}
            />
            <Select
              placeholder="Loại bài tập"
              allowClear
              value={filterLoai}
              onChange={(value) => setFilterLoai(value)}
              style={{ width: 150 }}
            >
              {Object.values(LoaiBaiTap).map((loai) => (
                <Option key={loai} value={loai}>{loai}</Option>
              ))}
            </Select>
            <RangePicker
              onChange={(dates) => {
                if (dates && dates[0] && dates[1]) {
                  setDateRange([dates[0], dates[1]]);
                } 
                else {
                  setDateRange(null);
                }
              }}
            />
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
            Thêm buổi tập
          </Button>
        </div>

        <Table
          columns={listCot}
          dataSource={filteredData}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editRecord ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
        visible={showModal}
        onOk={luu}
        onCancel={() => setShowModal(false)}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="ngayTap"
            label="Ngày tập"
            rules={[{ required: true, message: 'Vui lòng chọn ngày tập!' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item
            name="loaiBaiTap"
            label="Loại bài tập"
            rules={[{ required: true, message: 'Vui lòng chọn loại bài tập!' }]}
          >
            <Select placeholder="Chọn loại bài tập">
              {Object.values(LoaiBaiTap).map((loai) => (
                <Option key={loai} value={loai}>{loai}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="thoiLuong"
            label="Thời lượng (phút)"
            rules={[{ required: true, message: 'Vui lòng nhập thời lượng!' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="calo"
            label="Calo đốt (kcal)"
            rules={[{ required: true, message: 'Vui lòng nhập calo!' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="trangThai"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
          >
            <Select>
              {Object.values(TrangThaiBuoiTap).map((tt) => (
                <Option key={tt} value={tt}>{tt}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="ghiChu" label="Ghi chú">
            <Input.TextArea rows={3} placeholder="Nhập ghi chú thêm..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default NhatKyTapLuyen;
