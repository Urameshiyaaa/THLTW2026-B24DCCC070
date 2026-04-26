import React, { useState } from 'react';
import { Button, Card, Typography, Space,} from 'antd';
import { LuaChon, ThongTinVanDau } from '@/services/OanTuTiGame/typings';
import { NpcChonRandom, KetQuaCuoi, getIcon } from '@/pages/OanTuTiGame/Logic';
import History from '@/pages/OanTuTiGame/History';



const { Title, Text } = Typography;
const OanTuTiGame: React.FC = () => {
  const [listHist, setListHist] = useState<ThongTinVanDau[]>([]);
  const [vanHienTai, setVanHienTai] = useState<ThongTinVanDau | null>(null);
  const [score, setScore] = useState<number>(0);

  const handlePlayer = (userOption: LuaChon) => {
    const npcOption = NpcChonRandom();
    const ketQua = KetQuaCuoi(userOption, npcOption);

    if (ketQua === 'THANG') {
      setScore(score + 1);
    }

    const thongTinNewGame: ThongTinVanDau = {
      idVan: listHist.length + 1,
      userChon: userOption,
      npcChon: npcOption,
      ketQua: ketQua,
    };

    setVanHienTai(thongTinNewGame);
    setListHist([thongTinNewGame, ...listHist]); 
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: '0 20px' }}>

      <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
        🎮 Trò Chơi Oẳn Tù Tì
      </Title>

      <Card title="Đến lượt của bạn:" style={{ marginBottom: 20, textAlign: 'center' }}>
        <Space size="large">
          <Button type="primary" size="large" onClick={() => handlePlayer('KEO')} style={{ backgroundColor: 'red' }}>Kéo</Button>
          <Button type="primary" size="large" onClick={() => handlePlayer('BUA')} style={{ backgroundColor: 'green' }}>Búa</Button>
          <Button type="primary" size="large" onClick={() => handlePlayer('BAO')} style={{ backgroundColor: 'blue' }}>Bao</Button>
        </Space>
      </Card>

      {vanHienTai && (
        <Card style={{ marginBottom: 20, textAlign: 'center', backgroundColor: '#fafafa' }}>

          <Text style={{ fontSize: 16 }}>
            Bạn ra: <Text strong>{getIcon(vanHienTai.userChon)}</Text>
            <span style={{ margin: '0 20px', color: '#bfbfbf' }}>VS</span>
            Máy ra: <Text strong>{getIcon(vanHienTai.npcChon)}</Text>
          </Text>

          <div style={{ marginTop: 15 }}>
            <Title level={3} style={{ margin: 0, color: vanHienTai.ketQua === 'THANG' ? '#52c41a' : vanHienTai.ketQua === 'THUA' ? '#ff4d4f' : '#faad14' 
            }}>
              {vanHienTai.ketQua === 'THANG' ? 'Khá đấy!' : vanHienTai.ketQua === 'THUA' ? 'Tiếc quá, you are loser!' : 'Cỏ lúa bằng nhau'}
            </Title>
          </div>

        </Card>
      )}

      <Card title="Lịch sử đấu">
        <History listVanDau={listHist} />
      </Card>

    </div>
  );
};

export default OanTuTiGame;