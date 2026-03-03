import React, { useState, useEffect } from 'react';
import { Card, Typography, Button, List, Tag, Space } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import FormDoanSo from './FormDoanSo';
import { TrangThai, LuotDoan } from '@/services/Game/typings';



const {Title, Text} = Typography;
const maxLuot = 10;

const taoSoRandom = () => Math.floor(Math.random() * 100) + 1;
const GameDoanSo: React.FC = () => {
  const [soRandom, setSoRandom] = useState<number>(0);
  const [soLanDoanConLai, setSoLanDoanConLai] = useState<number>(maxLuot);
  const [lichSu, setLichSu] = useState<LuotDoan[]>([]);
  const [trangThai, setTrangThai] = useState<TrangThai>('DANG_CHOI');

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setSoRandom(taoSoRandom());
    setSoLanDoanConLai(maxLuot);
    setLichSu([]);
    setTrangThai('DANG_CHOI');
  };

  const checkSoDoan = (soUserNhap: number) => {
    if (trangThai !== 'DANG_CHOI') return;

    let thongBaoMoi = '';
    let loaiTrangThai: 'thap' | 'cao' | 'dung';
    let trangThaiMoi: TrangThai = 'DANG_CHOI';

    if (soUserNhap === soRandom) {
      thongBaoMoi = 'Chúc mừng! Bạn đã đoán đúng!';
      loaiTrangThai = 'dung';
      trangThaiMoi = 'THANG';
    } 
    else if (soUserNhap < soRandom) {
      thongBaoMoi = 'Bạn đoán quá thấp!';
      loaiTrangThai = 'thap';
    } 
    else {
      thongBaoMoi = 'Bạn đoán quá cao!';
      loaiTrangThai = 'cao';
    }

    const luotConLaiSauKhiDoan = soLanDoanConLai - 1;

    if (trangThaiMoi === 'DANG_CHOI' && luotConLaiSauKhiDoan === 0) {
      thongBaoMoi = `Bạn đã hết lượt! Số đúng là ${soRandom}`;
      trangThaiMoi = 'THUA';
    }

    setTrangThai(trangThaiMoi);
    setSoLanDoanConLai(luotConLaiSauKhiDoan);
    setLichSu([{ soDuDoan: soUserNhap, ketQua: thongBaoMoi, trangThai: loaiTrangThai }, ...lichSu]);
  };


  const ColorTag = (trangThaiLuot: string) => {
    if (trangThaiLuot === 'dung') return 'success';
    if (trangThaiLuot === 'cao') return 'warning';
    return 'processing';
  };

  return (
    <Card 
      style={{maxWidth: 450, margin: '40px auto', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
      bordered={false}
    >
      <div style={{textAlign: 'center', marginBottom: 24}}>
        <Title level={3} style={{ margin: 0 }}>Trò Chơi Đoán Số</Title>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
        <Text strong>Lượt còn lại:</Text>
        <Text strong type={soLanDoanConLai <= 3 && trangThai === 'DANG_CHOI' ? 'danger' : undefined} style={{ fontSize: 16 }}>
          {soLanDoanConLai} / {maxLuot}
        </Text>
      </div>

      <FormDoanSo xuLyDoan={checkSoDoan} trangThaiGame={trangThai} />

      {trangThai !== 'DANG_CHOI' && (
        <Button 
          type="primary" 
          block 
          size="large" 
          icon={<ReloadOutlined />} 
          onClick={resetGame}
          style={{ marginTop: 8 }}
        >
          Reset!
        </Button>
      )}

      {lichSu.length > 0 && (
        <div style={{marginTop: 32}}>
          <Title level={5}>Lịch sử dự đoán</Title>
          <List
            size="small"
            bordered
            dataSource={lichSu}
            style={{maxHeight: 250, overflowY: 'auto'}}
            renderItem={(luot) => (
              <List.Item>
                <Space style={{width: '100%', justifyContent: 'space-between'}}>
                  <Text strong style={{fontSize: 16}}>{luot.soDuDoan}</Text>
                  <Tag color={ColorTag(luot.trangThai)} style={{margin: 0}}>
                    {luot.ketQua}
                  </Tag>
                </Space>
              </List.Item>
            )}
          />
        </div>
      )}
    </Card>
  );
};

export default GameDoanSo;