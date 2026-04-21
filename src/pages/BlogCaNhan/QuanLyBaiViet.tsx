import { Button, Card, Col, Form, Input, Modal, Popconfirm, Row, Select, Space, Table, Tag, message, } from 'antd';
import { useEffect, useState } from 'react';
import { getArticles, getTags, getBlogData, saveArticles } from '@/models/blogcanhan';
import { BaiViet, The } from '@/services/BlogCaNhan/mockData';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';

const { Option } = Select;

const QuanLyBaiViet = () => {
  const [posts, setPosts] = useState<BaiViet[]>([]);
  const [tags, setTags] = useState<The[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editPost, setEditPost] = useState<BaiViet | null>(null);
  const [form] = Form.useForm();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>(undefined);

  const getData = () => {
    getBlogData();
    setTags(getTags());
    setPosts(getArticles());
  };

  useEffect(() => {
    getData();
  }, []);

  const addP = () => {
    setEditPost(null);
    form.resetFields();
    setShowModal(true);
  };

  const editP = (record: BaiViet) => {
    setEditPost(record);
    form.setFieldsValue({
      tieuDe: record.tieuDe,
      slug: record.slug,
      tomTat: record.tomTat,
      noiDung: record.noiDung,
      anhDaiDien: record.anhDaiDien,
      tagIds: record.tagIds,
      trangThai: record.trangThai,
    });
    setShowModal(true);
  };

  const deleteP = (id: string) => {
    const newPosts = posts.filter((a) => a.id !== id);
    saveArticles(newPosts);
    setPosts(newPosts);
    message.success('Đã xóa bài viết thành công');
  };

  const submit = () => {
    form.validateFields().then((values) => {
      let newPosts: BaiViet[];
      const now = new Date().toISOString();

      if (editPost) {
        newPosts = posts.map((a) =>
          a.id === editPost.id
            ? {
              ...a,
              ...values,
              ngayCapNhat: now,
            }
            : a
        );
        message.success('Cập nhật bài viết thành công');
      }
      else {
        const newPost: BaiViet = {
          id: `bv_${Date.now()}`,
          ...values,
          ngayTao: now,
          ngayCapNhat: now,
          luotXem: 0,
        };
        newPosts = [...posts, newPost];
        message.success('Thêm mới bài viết thành công');
      }
      saveArticles(newPosts);
      setPosts(newPosts);
      setShowModal(false);
    });
  };

  const handleSearch = debounce((value: string) => {
    setSearch(value);
  }, 300);

  const filteredPosts = posts.filter((a) => {
    const filterSearch = a.tieuDe.toLowerCase().includes(search.toLowerCase());
    const filterStatus = status ? a.trangThai === status : true;
    return filterSearch && filterStatus;
  });

  const listCot = [
    {
      title: 'Ảnh',
      dataIndex: 'anhDaiDien',
      key: 'anhDaiDien',
      width: 80,
      render: (imgUrl: string) => (
        <img src={imgUrl} alt="Thumbnail" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
      ),
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      key: 'tieuDe',
      width: 300,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Published' ? 'green' : 'orange'}>
          {status === 'Published' ? 'Đã đăng' : 'Nháp'}
        </Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tagIds',
      key: 'tagIds',
      render: (tagIds: string[]) => {
        return tagIds.map(id => {
          const tag = tags.find(t => t.id === id);
          return tag ? <Tag key={id} color="blue">{tag.ten}</Tag> : null;
        });
      },
    },
    {
      title: 'Lượt xem',
      dataIndex: 'luotXem',
      key: 'luotXem',
      align: 'right',
      width: 100,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'ngayTao',
      key: 'ngayTao',
      width: 120,
      render: (dateStr: string) => new Date(dateStr).toLocaleDateString('vi-VN'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      align: 'center',
      render: (_, record: BaiViet) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => editP(record)}
          />
          <Popconfirm
            title="Xóa bài viết này?"
            onConfirm={() => deleteP(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="primary" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Quản lý bài viết" style={{ margin: 24 }}>
      <Row justify="space-between" style={{ marginBottom: 16 }}>
        <Col span={16}>
          <Space>

            <Input
              placeholder="Tìm kiếm theo tiêu đề..."
              prefix={<SearchOutlined />}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ width: 250 }}
              allowClear
            />

            <Select
              placeholder="Lọc trạng thái"
              style={{ width: 150 }}
              allowClear
              onChange={(val) => setStatus(val)}
            >
              <Option value="Published">Đã đăng</Option>
              <Option value="Draft">Nháp</Option>
            </Select>

          </Space>
        </Col>

        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={addP}>
            Thêm bài viết mới
          </Button>
        </Col>

      </Row>

      <Table
        dataSource={filteredPosts}
        listCot={listCot}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        bordered
      />

      <Modal
        title={editPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
        visible={showModal}
        onOk={submit}
        onCancel={() => setShowModal(false)}
        destroyOnClose
        width={800}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="tieuDe" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
                <Input placeholder="Nhập tiêu đề bài viết" onChange={(e) => {
                  if (!editPost) {
                    const vl = e.target.value;
                    const slug = vl.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                    form.setFieldsValue({ slug });
                  }
                }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="slug" label="Slug (Đường dẫn tĩnh)" rules={[{ required: true, message: 'Vui lòng nhập slug' }]}>
                <Input placeholder="Bai-viet-cua-toi" />
              </Form.Item>
            </Col>

          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="trangThai" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]} initialValue="Draft">
                <Select>
                  <Option value="Published">Đã đăng</Option>
                  <Option value="Draft">Nháp</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="tagIds" label="Thẻ">
                <Select mode="multiple" placeholder="Chọn thẻ" style={{ width: '100%' }}>
                  {tags.map((tag) => (
                    <Option key={tag.id} value={tag.id}>
                      {tag.ten}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="anhDaiDien" label="Ảnh đại diện (URL)" rules={[{ required: true, message: 'Vui lòng nhập link ảnh' }]}>
            <Input placeholder="https://example.com/image.png" />
          </Form.Item>

          <Form.Item name="tomTat" label="Tóm tắt" rules={[{ required: true, message: 'Vui lòng nhập nội dung tóm tắt' }]}>
            <Input.TextArea rows={2} placeholder="Nhập tóm tắt..." />
          </Form.Item>

          <Form.Item name="noiDung" label="Nội dung (hỗ trợ Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
            <Input.TextArea rows={8} placeholder="Nhập nội dung..." />
          </Form.Item>

        </Form>
      </Modal>
    </Card>
  );
};

export default QuanLyBaiViet;
