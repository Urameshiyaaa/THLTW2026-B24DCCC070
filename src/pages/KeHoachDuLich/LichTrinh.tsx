import { useMemo } from 'react';
import { Card, Button, Typography, Row, Col, Statistic, Empty, message } from 'antd';
import { DeleteOutlined, MenuOutlined } from '@ant-design/icons';
import { SortableContainer, SortableElement, SortableHandle } from 'react-sortable-hoc';
import { useAppContext } from '../context/DuLichContext';


const { Title, Text } = Typography;

const DragHandle = SortableHandle(() => (
    <MenuOutlined style={{ cursor: 'grab', color: '#999', marginRight: 16, fontSize: 18 }} />
));

const SortableItem = SortableElement(({ muc, xoaMuc }: any) => (
    <Card 
        style={{ marginBottom: 12 }} 
        bodyStyle={{ display: 'flex', alignItems: 'center', width: '100%', padding: '12px 16px' }}
    >
        <DragHandle />
        <img 
            src={muc.diemDen.hinhAnh} 
            alt={muc.diemDen.tenDiemDen} 
            style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 4, marginRight: 16 }} 
        />
        <div style={{ flex: 1 }}>
            <Text strong style={{ fontSize: 16 }}>{muc.diemDen.tenDiemDen} - Ngày {muc.ngayThu}</Text>
            <div>
                <Text type="secondary">
                    Thời gian tham quan: {muc.diemDen.thoiGianThamQuan}h | 
                    Chi phí: {(muc.diemDen.chiPhiAnUong + muc.diemDen.chiPhiDiChuyen + muc.diemDen.chiPhiLuuTru).toLocaleString()} VNĐ
                </Text>
            </div>
        </div>
        <Button danger icon={<DeleteOutlined />} onClick={() => xoaMuc(muc.idMuc)}>Xoá</Button>
    </Card>
));

const SortableList = SortableContainer(({ items, xoaMuc }: any) => {
    return (
        <div>
            {items.map((value: any, index: number) => (
                <SortableItem key={`item-${value.idMuc}`} index={index} muc={value} xoaMuc={xoaMuc} />
            ))}
        </div>
    );
});

const arrayMove = (array: any[], fromIndex: number, toIndex: number) => {
    const newArray = [...array];
    const startIndex = fromIndex < 0 ? newArray.length + fromIndex : fromIndex;
    if (startIndex >= 0 && startIndex < newArray.length) {
        const endIndex = toIndex < 0 ? newArray.length + toIndex : toIndex;
        const [item] = newArray.splice(fromIndex, 1);
        newArray.splice(endIndex, 0, item);
    }
    return newArray;
};

const LichTrinh = () => {
    const { lichTrinhDuLien, setLichTrinhDuLien } = useAppContext();

    const xoaMuc = (idMuc: string) => {
        const lichTrinhMoi = lichTrinhDuLien.filter(m => m.idMuc !== idMuc);
        setLichTrinhDuLien(lichTrinhMoi);
        message.success('Đã xoá điểm đến khỏi lịch trình!');
    };

    const xapXepLai = ({ oldIndex, newIndex }: any) => {
        const kichTrinhMoi = arrayMove(lichTrinhDuLien, oldIndex, newIndex).map((muc, index) => ({
            ...muc,
            ngayThu: index + 1
        }));
        setLichTrinhDuLien(kichTrinhMoi);
    };

    const tinhToan = useMemo(() => {
        let tongThoiGian = 0;
        let tongChiPhi = 0;
        
        lichTrinhDuLien.forEach(muc => {
            tongThoiGian += muc.diemDen.thoiGianThamQuan;
            tongChiPhi += muc.diemDen.chiPhiAnUong + muc.diemDen.chiPhiDiChuyen + muc.diemDen.chiPhiLuuTru;
        });

        return { tongThoiGian, tongChiPhi };
    }, [lichTrinhDuLien]);

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Row gutter={24}>
                <Col xs={24} md={16}>
                    <Card title={<Title level={3} style={{ margin: 0 }}>Lịch trình du lịch</Title>}>
                        {lichTrinhDuLien.length > 0 ? (
                            <SortableList 
                                items={lichTrinhDuLien} 
                                onSortEnd={xapXepLai} 
                                useDragHandle 
                                xoaMuc={xoaMuc}
                            />
                        ) : (
                            <Empty description="Chưa có điểm đến nào trong lịch trình" />
                        )}
                    </Card>
                </Col>

                <Col xs={24} md={8}>
                    <Card title="Tính toán tổng quan" style={{ position: 'sticky', top: 24 }}>
                        <Statistic 
                            title="Tổng thời gian tham quan" 
                            value={tinhToan.tongThoiGian} 
                            suffix="Giờ" 
                            style={{ marginBottom: 16 }}
                        />
                        <Statistic 
                            title="Dự kiến tổng ngân sách" 
                            value={tinhToan.tongChiPhi} 
                            suffix="VNĐ" 
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};
export default LichTrinh;
