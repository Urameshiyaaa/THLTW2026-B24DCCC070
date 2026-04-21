import { Card, Col, Input, List, Row, Tag, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { getArticlesWithTags, getProfile, getTags, getBlogData } from '@/models/blogcanhan';
import type { BaiViet, The } from '@/services/BlogCaNhan/mockData';
import { CalendarOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { history } from 'umi';
import debounce from 'lodash/debounce';

const { Title, Paragraph, Text } = Typography;

const TrangChu = () => {
  const [posts, setPosts] = useState<(BaiViet & { tagsObj: The[] })[]>([]);
  const [tags, setTags] = useState<The[]>([]);
  const [tenTg, setTenTg] = useState('');

  const [search, setSearch] = useState('');
  const [selectTagId, setSelectTagId] = useState<string | null>(null);

  useEffect(() => {
    getBlogData();
    const fetchPosts = getArticlesWithTags().filter(a => a.trangThai === 'Published');
    setPosts(fetchPosts);
    setTags(getTags());
    setTenTg(getProfile().ten);
  }, []);

  const handleSearch = debounce((value: string) => {
    setSearch(value);
  }, 300);

  const selectTag = (tagId: string) => {
    if (selectTagId === tagId) {
      setSelectTagId(null);
    } 
    else {
      setSelectTagId(tagId);
    }
  };

  const filteredPosts = posts.filter(a => {
    const searchText = a.tieuDe.toLowerCase().includes(search.toLowerCase()) || a.tomTat.toLowerCase().includes(search.toLowerCase());
    const tagId = selectTagId ? a.tagIds.includes(selectTagId) : true;
    return searchText && tagId;
  });

  return (
    <div style={{ maxWidth: 1200, margin: '24px auto', padding: '0 24px' }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Bài viết mới nhất</Title>
        </Col>
        <Col>
          <Input
            placeholder="Tìm kiếm bài viết..."
            prefix={<SearchOutlined />}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: 300, borderRadius: 20 }}
            size="large"
            allowClear
          />
        </Col>
      </Row>

      <Row style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Text strong style={{ marginRight: 8 }}>Lọc theo thẻ:</Text>
          <Tag
            color={selectTagId === null ? 'blue' : 'default'}
            style={{ cursor: 'pointer', padding: '4px 8px', fontSize: 14 }}
            onClick={() => setSelectTagId(null)}
          >
            Tất cả
          </Tag>
          {tags.map(tag => (
            <Tag
              key={tag.id}
              color={selectTagId === tag.id ? 'blue' : 'default'}
              style={{ cursor: 'pointer', padding: '4px 8px', fontSize: 14 }}
              onClick={() => selectTag(tag.id)}
            >
              {tag.ten}
            </Tag>
          ))}
        </Col>
      </Row>

      <List
        grid={{ gutter: 24, column: 3, xs: 1, sm: 2, lg: 3 }}
        dataSource={filteredPosts}
        pagination={{ pageSize: 9, position: 'bottom', align: 'center', }}
        renderItem={(item) => (
          <List.Item>
            <Card
              hoverable
              cover={
                <img
                  alt={item.tieuDe}
                  src={item.anhDaiDien || 'https://via.placeholder.com/400x200?text=No+Image'}
                  style={{ height: 200, objectFit: 'cover' }}
                />
              }
              bodyStyle={{ padding: 16 }}
              style={{ borderRadius: 12, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
              onClick={() => history.push(`/blog/chi-tiet-bai-viet/${item.slug}`)}
            >
              
              <div style={{ marginBottom: 12 }}>
                {item.tagsObj.map(t => (
                  <Tag key={t.id} color="cyan">{t.ten}</Tag>
                ))}
              </div>

              <Title level={4} style={{ marginTop: 0, marginBottom: 8, fontSize: 18, flex: 1 }}>
                {item.tieuDe}
              </Title>

              <Paragraph type="secondary" ellipsis={{ rows: 3 }}>
                {item.tomTat}
              </Paragraph>

              <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  <UserOutlined style={{ marginRight: 4 }} />{tenTg}
                </Text>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  <CalendarOutlined style={{ marginRight: 4 }} />
                  {new Date(item.ngayTao).toLocaleDateString('vi-VN')}
                </Text>
              </div>

            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default TrangChu;
