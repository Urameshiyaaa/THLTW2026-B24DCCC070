import { useState, useMemo } from 'react';
import { useModel } from 'umi';
import { Table, Tabs, Card, Statistic, Tag, Button, Modal, Form, Input, Select, Row, Col, InputNumber, message, Space 
} from 'antd';
import { EditOutlined, EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';




const {Option} = Select;
const QuanLyPage = () => {
  const { danhSachSanPham, danhSachDonHang, suaSanPham, taoDonHang, capNhatTrangThaiDon } = useModel('quanlydonhang');

  const [tabHienTai, setTabHienTai] = useState('sanpham');
  const [filterSP, setFilterSP] = useState({ name: '', cat: '', status: '' });
  const [modalSua, setModalSua] = useState(false);
  const [spDangSua, setSpDangSua] = useState(null);

  const [filterDH, setFilterDH] = useState({ key: '', status: '' });
  const [modalTaoDon, setModalTaoDon] = useState(false);
  const [modalChiTiet, setModalChiTiet] = useState(false);
  const [dhDangXem, setDhDangXem] = useState<DonHangMau.Record | null>(null);
  const [form] = Form.useForm();

  
  const dsHienThiSP = useMemo(() => {
    return danhSachSanPham.filter((sp: SanPhamMau.Record) => {
      let stt = sp.quantity === 0 ? 'Hết hàng' : (sp.quantity <= 10 ? 'Sắp hết' : 'Còn hàng');
      debugger
      return (
        (!filterSP.name.trim() || sp.name?.toLowerCase().includes(filterSP.name.toLowerCase())) &&
        (!filterSP.cat || sp.category === filterSP.cat) &&
        (!filterSP.status || stt === filterSP.status)
      );
    });
  }, [danhSachSanPham, filterSP]);


  const dsHienThiDH = useMemo(() => {
    return danhSachDonHang.filter((dh: DonHangMau.Record) => {
      debugger
      return (
        (!filterDH.key || dh.customerName.includes(filterDH.key) || dh.id.includes(filterDH.key)) &&
        (!filterDH.status || dh.status === filterDH.status)
      );
      
    });
  }, [danhSachDonHang, filterDH]);


  const doanhThu = useMemo(() => 
    danhSachDonHang.filter((d: DonHangMau.Record) => d.status === 'Hoàn thành').reduce((sum: number, d: {totalAmount: number}) => sum + d.totalAmount, 0)
  , [danhSachDonHang]);


  const handleSuaSP = (values: SanPhamMau.Record) => {
    suaSanPham({ ...spDangSua, ...values });
    setModalSua(false);
    message.success('Đã cập nhật sản phẩm');
  };


  const handleTaoDon = (values: { tenKhach: string; sdt: string; diaChi: string; ids: string[]; [key: string]: any }) => {
    const chiTiet = values.ids.map(id => {
      const sp = danhSachSanPham.find((s: DonHangMau.Record) => s.id === id);
      const sl = values[`sl_${id}`] || 1;
      return {
        productId: Number(id),
        productName: sp.name,
        quantity: Number(sl),
        price: Number(sp.price)
      };
      
   
    });

    const tong = chiTiet.reduce((sum: number, item: {price: number; quantity: number}) => sum + (item.price * item.quantity), 0);
    debugger

    taoDonHang({
      id: `DH${Date.now()}`,
      customerName: values.tenKhach,
      phone: values.sdt,
      address: values.diaChi,
      products: chiTiet,
      totalAmount: tong,
      status: 'Chờ xử lý',
      createdAt: dayjs().format('YYYY-MM-DD')
    });

    setModalTaoDon(false);
    form.resetFields();
    message.success('Tạo đơn hàng thành công');
  };


  const colsSP = [
    { title: 'STT', render: (_,__,i: number) => i + 1, align: 'center' },
    { title: 'Tên SP', dataIndex: 'name', align: 'center' },
    { title: 'Danh mục', dataIndex: 'category', align: 'center' },
    { title: 'Giá', dataIndex: 'price', align: 'center', render: (v) => v.toLocaleString()},
    { title: 'Tồn', dataIndex: 'quantity', align: 'center' },
    { title: 'Trạng thái', align: 'center', render: (_, r: { quantity: number; }) => {
        const sl = r.quantity;
        return <Tag color={sl===0 ? 'red' : sl<=10 ? 'orange' : 'green'}>
          {sl===0 ? 'Hết hàng' : sl<=10 ? 'Sắp hết' : 'Còn hàng'}
        </Tag>
    }},
    { title: 'Thao tác', align: 'center', render: (_, r) => <Button icon={<EditOutlined/>} onClick={()=>{setSpDangSua(r); setModalSua(true)}}/>}
  ];

  const colsDH = [
    { title: 'Mã', dataIndex: 'id', align: 'center' },
    { title: 'Khách hàng', dataIndex: 'customerName', align: 'center' },
    { title: 'Tổng tiền', dataIndex: 'totalAmount', align: 'center', render: (v: { toLocaleString: () => any; }) => v.toLocaleString()},
    { title: 'Trạng thái', dataIndex: 'status', align: 'center', render: (v, r: { id: string; }) => (
      <Select value={v} onChange={(v) => capNhatTrangThaiDon(r.id, v)} style={{width: 130}}>
        <Option value="Chờ xử lý">Chờ xử lý</Option>
        <Option value="Đang giao">Đang giao</Option>
        <Option value="Hoàn thành">Hoàn thành</Option>
        <Option value="Đã hủy">Đã hủy</Option>
      </Select>
    )},
    { title: 'Chi tiết', align: 'center', render: (_, r) => <Button icon={<EyeOutlined/>} onClick={()=>{setDhDangXem(r); setModalChiTiet(true)}}/>}
  ];

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="Sản phẩm" value={danhSachSanPham.length} /></Card></Col>
        <Col span={8}><Card><Statistic title="Đơn hàng" value={danhSachDonHang.length} /></Card></Col>
        <Col span={8}><Card><Statistic title="Doanh thu" value={doanhThu} suffix="VNĐ" valueStyle={{color: '#3f8600'}}/></Card></Col>
      </Row>

      <Tabs activeKey={tabHienTai} onChange={setTabHienTai}>
        <Tabs.TabPane tab="Sản phẩm" key="sanpham">
          <Space style={{ marginBottom: 16 }}>
            <Input placeholder="Tên SP" onChange={e => setFilterSP({...filterSP, name: e.target.value})} />
            <Select placeholder="Trạng thái" allowClear onChange={v => setFilterSP({...filterSP, status: v})} style={{width: 150}}>
              <Option value="Còn hàng">Còn hàng</Option>
              <Option value="Sắp hết">Sắp hết</Option>
              <Option value="Hết hàng">Hết hàng</Option>
            </Select>
          </Space>
          <Table dataSource={dsHienThiSP} columns={colsSP} rowKey="id" pagination={{ pageSize: 5 }} />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Đơn hàng" key="donhang">
          <Space style={{ marginBottom: 16 }} size="middle">
            <Button type="primary" onClick={() => setModalTaoDon(true)}>Tạo đơn</Button>
        
            <Input 
              placeholder="Tìm mã đơn/tên khách" 
              style={{ width: 200 }} 
              onChange={e => setFilterDH({...filterDH, key: e.target.value})} 
              allowClear
            />
            
            <Select 
              placeholder="Lọc theo trạng thái" 
              style={{ width: 150 }} 
              allowClear 
              onChange={v => setFilterDH({...filterDH, status: v})}
            >
              <Option value="Chờ xử lý">Chờ xử lý</Option>
              <Option value="Đang giao">Đang giao</Option>
              <Option value="Hoàn thành">Hoàn thành</Option>
              <Option value="Đã hủy">Đã hủy</Option>
            </Select>
          </Space>
          
          <Table dataSource={dsHienThiDH} columns={colsDH} rowKey="id" />
        </Tabs.TabPane>
      </Tabs>

      <Modal title="Sửa sản phẩm" visible={modalSua} onCancel={() => setModalSua(false)} footer={null} destroyOnClose>
        <Form initialValues={spDangSua || undefined} onFinish={handleSuaSP} layout="vertical">
          <Form.Item name="name" label="Tên"><Input /></Form.Item>
          <Form.Item 
              name="price" 
              label="Giá"
              rules={[{ type: 'integer', min:0, message: 'Giá phải là số nguyên dương!' }]}
          >
            <InputNumber style={{width: '100%'}}/>
          </Form.Item>
          <Form.Item 
              name="quantity" 
              label="Số lượng"
              rules={[{type: 'integer', min: 0, message: 'Số lượng phải là số nguyên dương!'}]}
            >
                <InputNumber style={{width: '100%'}}/>
          </Form.Item>
          <Button type="primary" htmlType="submit">Lưu</Button>
        </Form>
      </Modal>

      <Modal title="Tạo đơn hàng" visible={modalTaoDon} onCancel={() => setModalTaoDon(false)} footer={null} width={600}>
        <Form form={form} onFinish={handleTaoDon} layout="vertical">
          <Form.Item name="tenKhach" label="Tên KH" rules={[{required: true}]}><Input/></Form.Item>
          <Form.Item 
            name="sdt" 
            label="SĐT" 
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại!' },
              { len: 10, message: 'Số điện thoại phải có đúng 10 chữ số!' },
              { pattern: /^[0-9]+$/, message: 'Số điện thoại chỉ được chứa chữ số!' },
            ]}
            >
              <Input 
                maxLength={10} 
                onKeyPress={(event) => {
                  if (!/[0-9]/.test(event.key)) {
                    event.preventDefault();
                  }
                }}
              />
            </Form.Item>
          <Form.Item name="diaChi" label="Địa chỉ" rules={[{required: true}]}><Input/></Form.Item>
          <Form.Item name="ids" label="Sản phẩm" rules={[{required: true}]}>
            <Select mode="multiple">
              {danhSachSanPham.filter((s: { quantity: number; }) => s.quantity > 0).map((s: SanPhamMau.Record) => (
                <Option key={s.id} value={s.id}>{s.name} (Còn: {s.quantity})</Option>
              ))}
            </Select>
          </Form.Item>
  
          <Form.Item noStyle shouldUpdate>
            {({ getFieldValue }) => {
              const ids = getFieldValue('ids') || [];
              return ids.map((id: number | null | undefined) => {
                 const sp = danhSachSanPham.find((s: { id: number; }) => s.id === id);
                 return (
                   <Form.Item 
                      key={id} 
                      name={`sl_${id}`} 
                      label={`SL: ${sp?.name}`} 
                      initialValue={1}
                      rules={[{ type: 'integer', min: 1, message: 'Số lượng phải là số nguyên dương!' }]}>
                     <InputNumber max={sp?.quantity} />
                   </Form.Item>
                 )
              });
            }}
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Hoàn tất</Button>
        </Form>
      </Modal>
      
      <Modal title="Chi tiết đơn" visible={modalChiTiet} onCancel={()=>setModalChiTiet(false)} footer={null}>
         {dhDangXem && (
           <Table 
              dataSource={dhDangXem.products} 
              pagination={false} 
              columns={[
               { title: 'Tên', dataIndex: 'productName', align: 'center' },
               { title: 'SL', dataIndex: 'quantity', align: 'center' },
               { title: 'Giá', dataIndex: 'price', align: 'center', render: v=>v.toLocaleString() }
             ]}
           />
         )}
      </Modal>
    </div>
  );
};

export default QuanLyPage;