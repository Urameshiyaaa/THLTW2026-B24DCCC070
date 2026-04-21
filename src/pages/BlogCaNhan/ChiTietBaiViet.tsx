import { Avatar, Button, Card, Col, Divider, Row, Tag, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useParams, history } from 'umi';
import ReactMarkdown from 'react-markdown';
import { getArticles, getProfile, getTags, getBlogData, saveArticles } from '@/models/blogcanhan';
import { BaiViet, The } from '@/services/BlogCaNhan/mockData';
import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const ChiTietBaiViet = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<(BaiViet & { tagsObj: The[] }) | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<(BaiViet & { tagsObj: The[] })[]>([]);
  const [author, setAuthor] = useState(getProfile());

  useEffect(() => {
    getBlogData();
    const allArticles = getArticles();
    const allTags = getTags();
    const profile = getProfile();
    setAuthor(profile);

    const postIdx = allArticles.findIndex(a => a.slug === slug);
    if (postIdx > -1) {
      const foundPost = allArticles[postIdx];
      const updatePost = { 
        ...foundPost, 
        luotXem: foundPost.luotXem + 1 
      };
      const newPosts = [...allArticles];
      newPosts[postIdx] = updatePost;
      saveArticles(newPosts);

      const postTags = updatePost.tagIds.map(id => allTags.find(t => t.id === id)).filter(Boolean) as The[];
      setPost({ 
        ...updatePost, 
        tagsObj: postTags 
      });

      const postLienQuan = newPosts.filter(a =>
        a.id !== updatePost.id && 
        a.trangThai === 'Published' &&
        a.tagIds.some(tagId => updatePost.tagIds.includes(tagId))
      ).slice(0, 3);

      const mapRelatedPosts = postLienQuan.map(r => {
        const relatedTags = r.tagIds.map(id => allTags.find(t => t.id === id)).filter(Boolean) as The[];
        return { 
          ...r, 
          tagsObj: relatedTags 
        };
      });
      setRelatedPosts(mapRelatedPosts);
    } 
    else {
      setPost(null);
    }
  }, [slug]);

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Title level={3}>Không tìm thấy bài viết</Title>
        <Button onClick={() => history.push('/blog/trang-chu')}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '24px auto', padding: '0 24px' }}>
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => history.push('/blog/trang-chu')}
        style={{ paddingLeft: 0, marginBottom: 16 }}
      >
        Quay lại
      </Button>

      <Card bordered={false} bodyStyle={{ padding: 0 }}>
        {post.anhDaiDien && (
          <img
            src={post.anhDaiDien}
            alt={post.tieuDe}
            style={{ width: '100%', height: 400, objectFit: 'cover', borderRadius: 16, marginBottom: 24 }}
          />
        )}

        <div style={{ marginBottom: 16 }}>
          {post.tagsObj.map(t => (
            <Tag color="cyan" key={t.id}>{t.ten}</Tag>
          ))}
        </div>

        <Title level={1} style={{ marginTop: 0, marginBottom: 16 }}>
          {post.tieuDe}
        </Title>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>

            <Avatar src={author.anhDaiDien} size="large" />
            <div style={{ marginLeft: 12 }}>
              <div style={{ fontWeight: 600 }}>{author.ten}</div>
              <div style={{ color: '#8c8c8c', fontSize: 13 }}>
                <CalendarOutlined style={{ marginRight: 4 }} />
                {new Date(post.ngayTao).toLocaleDateString('vi-VN')}
              </div>
            </div>
          </div>

          <div style={{ color: '#8c8c8c' }}>
            <EyeOutlined style={{ marginRight: 4 }} />
            {post.luotXem} lượt xem
          </div>
        </div>

        <div className="markdown-body" style={{ fontSize: 16, lineHeight: 1.8 }}>
          <ReactMarkdown>
            {post.noiDung}
          </ReactMarkdown>
        </div>
      </Card>

      <Divider style={{ margin: '40px 0' }} />

      <Title level={3}>Bài viết liên quan</Title>
      {relatedPosts.length > 0 ? (
        <Row gutter={[16, 16]}>
          {relatedPosts.map((item) => (
            <Col xs={24} sm={12} md={8} key={item.id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={item.tieuDe}
                    src={item.anhDaiDien || 'https://via.placeholder.com/400x200?text=No+Image'}
                    style={{ height: 120, objectFit: 'cover' }}
                  />
                }
                bodyStyle={{ padding: 12 }}
                onClick={() => history.push(`/blog/chi-tiet-bai-viet/${item.slug}`)}
              >

                <div style={{ fontSize: 12, marginBottom: 4, color: '#8c8c8c' }}>
                  {item.tagsObj.slice(0, 2).map(t => t.ten).join(', ')}
                </div>

                <Title level={5} style={{ margin: 0 }} ellipsis={{ rows: 2 }}>
                  {item.tieuDe}
                </Title>

              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Text type="secondary">Chưa có bài viết liên quan.</Text>
      )}
    </div>
  );
};

export default ChiTietBaiViet;
