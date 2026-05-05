import { Avatar, Button, Card, Col, Divider, Row, Tag, Typography, Space } from 'antd';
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
      <div style={{ textAlign: 'center', padding: '100px 24px', background: '#f5f7fa', minHeight: '100vh' }}>
        <Title level={3}>Không tìm thấy bài viết</Title>
        <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>Bài viết bạn đang tìm kiếm có thể đã bị xóa hoặc không tồn tại.</Text>
        <Button size="large" type="primary" onClick={() => history.push('/blog/trang-chu')}>Quay lại trang chủ</Button>
      </div>
    );
  }

  const MarkdownComponents = {
    h1: ({ children }: any) => <h1 style={{ marginTop: '32px', marginBottom: '16px', fontWeight: 700, fontSize: '28px' }}>{children}</h1>,
    h2: ({ children }: any) => <h2 style={{ marginTop: '28px', marginBottom: '14px', fontWeight: 700, fontSize: '24px' }}>{children}</h2>,
    h3: ({ children }: any) => <h3 style={{ marginTop: '24px', marginBottom: '12px', fontWeight: 700, fontSize: '20px' }}>{children}</h3>,
    p: ({ children }: any) => <p style={{ marginBottom: '20px', fontSize: '17px', lineHeight: '1.8', color: '#333' }}>{children}</p>,
    blockquote: ({ children }: any) => (
      <blockquote style={{ borderLeft: '4px solid #1890ff', paddingLeft: '20px', fontStyle: 'italic', color: '#666', margin: '24px 0' }}>
        {children}
      </blockquote>
    ),
    img: ({ src, alt }: any) => (
      <img src={src} alt={alt} style={{ maxWidth: '100%', borderRadius: '8px', margin: '24px 0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
    ),
    code: ({ inline, children }: any) => (
      inline ? 
      <code style={{ background: '#f0f2f5', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>{children}</code> :
      <pre style={{ background: '#1e1e1e', color: '#d4d4d4', padding: '20px', borderRadius: '8px', overflowX: 'auto', margin: '24px 0' }}>
        <code style={{ background: 'transparent', padding: 0 }}>{children}</code>
      </pre>
    ),
  };

  return (
    <div style={{ background: '#fff', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial' }}>
      
      <div style={{ borderBottom: '1px solid #f0f0f0', padding: '12px 24px', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center' }}>
          <Button 
            type="text" 
            icon={<ArrowLeftOutlined />} 
            onClick={() => history.push('/blog/trang-chu')}
            style={{ fontWeight: 500 }}
          >
            Quay lại Blog
          </Button>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ marginBottom: 16 }}>
            {post.tagsObj.map(t => (
              <Tag color="blue" key={t.id} style={{ borderRadius: 12, padding: '2px 12px', border: 'none', background: '#e6f7ff', color: '#1890ff' }}>
                {t.ten}
              </Tag>
            ))}
          </div>
          
          <Title level={1} style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 24, lineHeight: 1.3 }}>
            {post.tieuDe}
          </Title>

          <Row justify="center" align="middle" gutter={24}>
            <Col>
              <Space>
                <Avatar src={author.anhDaiDien} size={40} style={{ border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} />
                <div style={{ textAlign: 'left' }}>
                  <Text strong style={{ display: 'block', lineHeight: 1.2 }}>{author.ten}</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>Tác giả</Text>
                </div>
              </Space>
            </Col>
            <Divider type="vertical" style={{ height: 32 }} />
            <Col>
              <Space size={16}>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  <CalendarOutlined style={{ marginRight: 6 }} />
                  {new Date(post.ngayTao).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </Text>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  <EyeOutlined style={{ marginRight: 6 }} />
                  {post.luotXem.toLocaleString()} lượt xem
                </Text>
              </Space>
            </Col>
          </Row>
        </div>

        {post.anhDaiDien && (
          <div style={{ marginBottom: 48, borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <img
              src={post.anhDaiDien}
              alt={post.tieuDe}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        )}

        <div className="blog-detail-body">
          <ReactMarkdown components={MarkdownComponents}>
            {post.noiDung}
          </ReactMarkdown>
        </div>

        <Divider style={{ margin: '64px 0' }} />

        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <Title level={3} style={{ margin: 0 }}>Bài viết liên quan</Title>
            <Button type="link" onClick={() => history.push('/blog/trang-chu')}>Xem tất cả</Button>
          </div>

          {relatedPosts.length > 0 ? (
            <Row gutter={[24, 24]}>
              {relatedPosts.map((item) => (
                <Col xs={24} sm={12} md={8} key={item.id}>
                  <Card
                    hoverable
                    bordered={false}
                    style={{ background: '#f9f9f9', borderRadius: 16, height: '100%' }}
                    bodyStyle={{ padding: 16 }}
                    cover={
                      <div style={{ height: 140, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
                        <img
                          alt={item.tieuDe}
                          src={item.anhDaiDien || 'https://via.placeholder.com/400x200?text=No+Image'}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    }
                    onClick={() => {
                      window.scrollTo(0, 0);
                      history.push(`/blog/chi-tiet-bai-viet/${item.slug}`);
                    }}
                  >
                    <div style={{ marginBottom: 8 }}>
                      {item.tagsObj.slice(0, 1).map(t => (
                        <Text key={t.id} type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>
                          {t.ten}
                        </Text>
                      ))}
                    </div>
                    <Title level={5} style={{ margin: 0, fontSize: 16, height: 48, overflow: 'hidden' }} ellipsis={{ rows: 2 }}>
                      {item.tieuDe}
                    </Title>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <div style={{ padding: '40px 0', textAlign: 'center', background: '#f9f9f9', borderRadius: 16 }}>
              <Text type="secondary">Chưa tìm thấy bài viết liên quan nào khác.</Text>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ChiTietBaiViet;
