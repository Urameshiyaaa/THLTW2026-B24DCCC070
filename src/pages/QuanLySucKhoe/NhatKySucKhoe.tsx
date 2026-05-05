import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Popconfirm, Modal, Form, InputNumber, DatePicker, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { mockChiSoSucKhoe } from '@/services/QuanLySucKhoe/mockData';
import { ChiSoSucKhoe } from '@/services/QuanLySucKhoe/typing';
import moment from 'moment';

const NhatKySucKhoe = () => {
  const [data, setData] = useState<ChiSoSucKhoe[]>(mockChiSoSucKhoe);
  const [showModal, setShowModal] = useState(false);
  const [editRecord, setEditRecord] = useState<ChiSoSucKhoe | null>(null);
  const [form] = Form.useForm();

  const tinhBMI = (canNang: number, chieuCaoCm: number) => {
    const chieuCaoM = chieuCaoCm / 100;
    const bmi = (canNang / (chieuCaoM * chieuCaoM)).toFixed(1);
    const floatBMI = parseFloat(bmi);
    let color = '';

    if (floatBMI < 18.5) color = 'blue';
    else if (floatBMI >= 18.5 && floatBMI <= 24.9) color = 'green';
    else if (floatBMI >= 25 && floatBMI <= 29.9) color = 'gold';
    else color = 'red';

    return { value: floatBMI, color };
  };

  const xoa = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    message.success('Đã xóa chỉ số sức khỏe thành công!');
  };

  const openModal = (record?: ChiSoSucKhoe) => {
    if (record) {
      setEditRecord(record);
      form.setFieldsValue({
        ...record,
        ngay: moment(record.ngay),
      });
    } 
    else {
      setEditRecord(null);
      form.resetFields();
      form.setFieldsValue({
        ngay: moment(),
      });
    }
    setShowModal(true);
  };

  const luu = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        ngay: values.ngay.format('YYYY-MM-DD'),
      };

      if (editRecord) {
        setData((prev) =>
          prev.map((item) => (item.id === editRecord.id ? { ...item, ...formattedValues } : item))
        );
        message.success('Cập nhật chỉ số sức khỏe thành công!');
      } 
      else {
        const newRecord: ChiSoSucKhoe = {
          ...formattedValues,
          id: Date.now().toString(),
        };
        setData((prev) => [newRecord, ...prev]);
        message.success('Thêm mới chỉ số sức khỏe thành công!');
      }
      setShowModal(false);
    });
  };

  const listCot = [
    {
      title: 'Ngày',
      dataIndex: 'ngay',
      key: 'ngay',
      align: "center",
      render: (text: string) => moment(text).format('DD/MM/YYYY'),
      sorter: (a: ChiSoSucKhoe, b: ChiSoSucKhoe) => moment(a.ngay).valueOf() - moment(b.ngay).valueOf(),
    },
    {
      title: 'Cân nặng (kg)',
      dataIndex: 'canNang',
      key: 'canNang',
      align: "center",
    },
    {
      title: 'Chiều cao (cm)',
      dataIndex: 'chieuCao',
      key: 'chieuCao',
      align: "center",
    },
    {
      title: 'BMI',
      key: 'bmi',
      align: "center",
      render: (_, record: ChiSoSucKhoe) => {
        const bmi = tinhBMI(record.canNang, record.chieuCao);
        return (
          <Tag color={bmi.color}>
            {bmi.value}
          </Tag>
        );
      },
    },
    {
      title: 'Nhịp tim lúc nghỉ',
      dataIndex: 'nhipTimLucNghi',
      key: 'nhipTimLucNghi',
      align: "center",
    },
    {
      title: 'Giờ ngủ',
      dataIndex: 'gioNgu',
      key: 'gioNgu',
      align: "center",
    },
    {
      title: 'Hành động',
      key: 'action',
      align: "center",
      render: (_, record: ChiSoSucKhoe) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => openModal(record)} />
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa chỉ số này?"
            onConfirm={() => xoa(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button type='primary' danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, minHeight: '100vh', background: '#f0f2f5' }}>
      <Card title="Nhật ký chỉ số sức khỏe" bordered={false}>
        <div style={{ marginBottom: 16 }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
            Thêm chỉ số
          </Button>
        </div>

        <Table
          columns={listCot}
          dataSource={data}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editRecord ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số sức khỏe mới'}
        visible={showModal}
        onOk={luu}
        onCancel={() => setShowModal(false)}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="ngay"
            label="Ngày ghi nhận"
            rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item
            name="canNang"
            label="Cân nặng (kg)"
            rules={[{ required: true, message: 'Vui lòng nhập cân nặng!' }]}
          >
            <InputNumber min={20} max={300} step={0.1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="chieuCao"
            label="Chiều cao (cm)"
            rules={[{ required: true, message: 'Vui lòng nhập chiều cao!' }]}
          >
            <InputNumber min={50} max={250} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="nhipTimLucNghi"
            label="Nhịp tim lúc nghỉ (bpm)"
            rules={[{ required: true, message: 'Vui lòng nhập nhịp tim!' }]}
          >
            <InputNumber min={30} max={200} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="gioNgu"
            label="Thời gian ngủ (giờ)"
            rules={[{ required: true, message: 'Vui lòng nhập thời gian ngủ!' }]}
          >
            <InputNumber min={0} max={24} step={0.5} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default NhatKySucKhoe;
