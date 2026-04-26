import { Card, Divider, Tag, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { getProfile, getBlogData } from '@/models/blogcanhan';
import { TacGia } from '@/services/BlogCaNhan/mockData';
import { FacebookOutlined, GithubOutlined, UserOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const GioiThieu = () => {
  const [profile, setProfile] = useState<TacGia | null>(null);

  useEffect(() => {
    getBlogData();
    setProfile(getProfile());
  }, []);

  if (!profile) return null;

  return (
    <div style={{ maxWidth: 800, margin: '24px auto' }}>
      <Card hoverable style={{ borderRadius: 16, overflow: 'hidden' }} bodyStyle={{ padding: 0 }}>
        <div style={{ height: 150, background: 'linear-gradient(90deg, #1890ff, #722ed1)', position: 'relative' }}>
          <div style={{ position: 'absolute', bottom: -50, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
            <img
              src={profile.anhDaiDien}
              alt="Avatar"
              style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                border: '4px solid white',
                backgroundColor: 'white',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>

        <div style={{ paddingTop: 60, paddingBottom: 24, paddingLeft: 24, paddingRight: 24, textAlign: 'center' }}>
          <Title level={2} style={{ marginBottom: 4 }}>{profile.ten}</Title>
          <Text type="secondary"><UserOutlined /> Tác giả Blog</Text>

          <Divider />

          <Title level={4}>Tiểu sử</Title>
          <Paragraph style={{ fontSize: 16 }}>
            {profile.tieuSu}
          </Paragraph>

          <Title level={4} style={{ marginTop: 24 }}>Kỹ năng</Title>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
            {profile.kyNang.map(skill => (
              <Tag color="cyan" key={skill} style={{ fontSize: 14, padding: '4px 12px' }}>
                {skill}
              </Tag>
            ))}
          </div>

          <Divider />

          <Title level={4}>Kết nối với tôi</Title>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, fontSize: 32 }}>
            {profile.mangXaHoi.facebook && (
              <a href={profile.mangXaHoi.facebook} target="_blank" rel="noreferrer" style={{ color: '#1877F2' }}>
                <FacebookOutlined />
              </a>
            )}
            {profile.mangXaHoi.github && (
              <a href={profile.mangXaHoi.github} target="_blank" rel="noreferrer" style={{ color: '#333' }}>
                <GithubOutlined />
              </a>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GioiThieu;
