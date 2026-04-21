import { Button, Card, Col, Form, Input, Modal, Popconfirm, Row, Table, Tag, message, } from 'antd';
import { useEffect, useState } from 'react';
import { getBlogData, saveTags, getTags, getArticles } from '@/models/blogcanhan';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { The } from '@/services/BlogCaNhan/mockData';

const QuanLyThe = () => {
  const [tags, setTags] = useState<The[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTag, setEditingTag] = useState<The | null>(null);
  const [form] = Form.useForm();

  const [soPost, setSoPost] = useState<Record<string, number>>({});

  const getData = () => {
    getBlogData();
    const loadedTags = getTags();
    const articles = getArticles();

    const counts: Record<string, number> = {};
    loadedTags.forEach(t => {
      counts[t.id] = articles.filter(a => a.tagIds.includes(t.id)).length;
    });

    setTags(loadedTags);
    setSoPost(counts);
  };

  useEffect(() => {
    getData();
  }, []);

  const addTag = () => {
    setEditingTag(null);
    form.resetFields();
    setShowModal(true);
  };

  const editTag = (record: The) => {
    setEditingTag(record);
    form.setFieldsValue({ ten: record.ten });
    setShowModal(true);
  };

  const deleteTag = (id: string) => {
    if (soPost[id] > 0) {
      message.error('Không thể xóa thẻ đang được sử dụng trong bài viết!');
      return;
    }
    const newTags = tags.filter((t) => t.id !== id);
    saveTags(newTags);
    setTags(newTags);
    message.success('Đã xóa thẻ thành công');
  };

  const submit = () => {
    form.validateFields().then((values) => {
      let newTags: The[];
      if (editingTag) {
        newTags = tags.map((t) => (t.id === editingTag.id ? { ...t, ten: values.ten } : t));
        message.success('Cập nhật thẻ thành công');
      } 
      else {
        const newTag: The = { id: `tag_${Date.now()}`, ten: values.ten };
        newTags = [...tags, newTag];
        message.success('Thêm mới thẻ thành công');
      }
      saveTags(newTags);
      setTags(newTags);
      setShowModal(false);
    });
  };

  const listCot = [
    {
      title: 'Tên thẻ',
      dataIndex: 'ten',
      key: 'ten',
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: 'Số bài viết đang sử dụng',
      key: 'count',
      align: 'center',
      render: (_, record: The) => {
        return soPost[record.id] || 0;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center',
      render: (_, record: The) => (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => editTag(record)}
          />
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa thẻ này?"
            onConfirm={() => deleteTag(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="primary" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <Card title="Quản lý tags" style={{ margin: 24 }}>
      <Row justify="end" style={{ marginBottom: 16 }}>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={addTag}>
            Thêm thẻ mới
          </Button>
        </Col>
      </Row>

      <Table 
        dataSource={tags} 
        columns={listCot} 
        rowKey="id" 
        pagination={{ pageSize: 10 }} 
        bordered 
      />

      <Modal
        title={editingTag ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
        visible={showModal}
        onOk={submit}
        onCancel={() => setShowModal(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="ten"
            label="Tên thẻ"
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
          >
            <Input placeholder="Ví dụ: Romcom, tragedy,..." />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default QuanLyThe;
