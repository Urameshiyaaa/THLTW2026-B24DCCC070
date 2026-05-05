import React from 'react';
import { Table, Tag } from 'antd';
import { ThongTinVanDau } from '@/services/OanTuTiGame/typings';
import { getIcon } from '@/pages/OanTuTiGame/Logic';



interface HistoryProps {
  listVanDau: ThongTinVanDau[];
}
const History: React.FC<HistoryProps> = ({ listVanDau }) => {
  const listCot = [
    { 
      title: 'Ván thứ', 
      dataIndex: 'idVan', 
      align: 'center',
      key: 'idVan' 
    },
    {
      title: 'Bạn chọn',
      dataIndex: 'userChon',
      key: 'userChon',
      render: (value: string) => getIcon(value as any),
    },
    {
      title: 'Máy chọn',
      dataIndex: 'npcChon',
      key: 'npcChon',
      render: (value: string) => getIcon(value as any),
    },
    {
      title: 'Kết quả',
      dataIndex: 'ketQua',
      align: 'center',
      key: 'ketQua',
      render: (value: string) => {
        const color = value === 'THANG' ? 'green' : value === 'THUA' ? 'red' : 'default';
        const KqColors: Record<string, string> = {
            THANG: 'Thắng',
            THUA: 'Thua',
            HOA: 'Hòa'
        };
        return <Tag color={color}>{KqColors[value]}</Tag>;
      },
    },
  ];

  return (
    <Table 
      dataSource={listVanDau} 
      columns={listCot}
      rowKey="idVan" 
      pagination={{ pageSize: 5 }}
    />
  );
};

export default History;