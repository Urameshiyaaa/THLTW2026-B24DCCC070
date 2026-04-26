import React, { useState } from 'react';
import { Form, Select, Button, InputNumber, Space, Card, message, List, Modal, Input, Tag, Popconfirm } from 'antd';
import { PlusOutlined, MinusCircleOutlined, SaveOutlined, DeleteOutlined } from '@ant-design/icons';
import { DieuKienDeThi, DeThi, CauHoi, CauTrucDe } from '@/services/QuanLyNganHangCauHoiTuLuan/typings';
import { danhSachMonHoc, danhSachKhoiKienThuc, danhSachCauHoiMau } from '@/models/mockData';



const QuanLyDeThi: React.FC = () => {
  const [form] = Form.useForm();
  const [listDeThiDaTao, setListDeThiDaTao] = useState<DeThi[]>([]);
  const [danhSachCauTruc, setDanhSachCauTruc] = useState<CauTrucDe[]>([]);
  const [deThiDangXem, setDeThiDangXem] = useState<DeThi | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [tenCauTrucMoi, setTenCauTrucMoi] = useState('');

  const taoDeThi = (formVal: any) => {
    const { idMonHoc, dieuKien } = formVal;
    let listCauHoiDaChon: CauHoi[] = [];

    for (const dk of dieuKien as DieuKienDeThi[]) {
      const cauHoiPhuHop = danhSachCauHoiMau.filter(c => c.idMonHoc === idMonHoc && c.mucDo === dk.mucDo && c.idKhoiKienThuc === dk.idKhoiKienThuc);

      if (cauHoiPhuHop.length < dk.soLuong) {
        message.error(`Lỗi: Không đủ câu hỏi mức độ [${dk.mucDo}] cho khối kiến thức này. Yêu cầu ${dk.soLuong}, hiện có ${cauHoiPhuHop.length}.`);
        return;
      }

      const cauHoiRandom = cauHoiPhuHop.slice(0, dk.soLuong);
      listCauHoiDaChon = [...listCauHoiDaChon, ...cauHoiRandom];
    }

    const deThiMoi: DeThi = {
      id: Date.now().toString(),
      tenDeThi: `Đề thi môn ${danhSachMonHoc.find(m => m.id === idMonHoc)?.tenMon} - ${new Date().toLocaleTimeString()}`,
      idCauTruc: 'cautruc1',
      danhSachCauHoi: listCauHoiDaChon
    };

    setListDeThiDaTao([...listDeThiDaTao, deThiMoi]);
    message.success('Tạo đề thi thành công!');
  };

  const deleteDeThi = (idDe: string) => {
    setListDeThiDaTao(listDeThiDaTao.filter(de => de.id !== idDe));
    message.warning('Đã xóa đề thi.');
  };

  const saveCauTruc = async () => {
    try {
      const values = await form.validateFields();
      if (!tenCauTrucMoi.trim()) {
        message.warning('Vui lòng nhập tên cho cấu trúc này!');
        return;
      }

      const cauTrucMoi: CauTrucDe = {
        id: Date.now().toString(),
        tenCauTruc: tenCauTrucMoi,
        idMonHoc: values.idMonHoc,
        danhSachDieuKien: values.dieuKien,
      };

      setDanhSachCauTruc([...danhSachCauTruc, cauTrucMoi]);
      message.success('Đã lưu cấu trúc thành công!');
      setOpenModal(false);
      setTenCauTrucMoi('');
    } 
    catch (error) {
      message.error('Vui lòng điền đầy đủ thông tin biểu mẫu trước khi lưu cấu trúc!');
    }
  };

  const deleteCauTruc = (id: string) => {
    setDanhSachCauTruc(danhSachCauTruc.filter(c => c.id !== id));
    message.success('Đã xóa cấu trúc.');
  };

  const setDataBieuMau = (cauTruc: CauTrucDe) => {
    form.setFieldsValue({
      idMonHoc: cauTruc.idMonHoc,
      dieuKien: cauTruc.danhSachDieuKien
    });
    message.success(`Đã tải dữ liệu của cấu trúc: ${cauTruc.tenCauTruc}`);
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">

      <Card title="Cấu trúc & Đề thi">

        {danhSachCauTruc.length > 0 && (
          <div style={{ marginBottom: 20, padding: 10, background: '#f5f5f5', borderRadius: 8 }}>
            <span style={{ marginRight: 10, fontWeight: 'bold' }}>Sử dụng cấu trúc đã lưu:</span>
            <Select 
              placeholder="Chọn cấu trúc..." 
              style={{ width: 300 }}
              onChange={(id) => {
                const ct = danhSachCauTruc.find(c => c.id === id);
                if (ct) setDataBieuMau(ct);
              }}
            >
              {danhSachCauTruc.map(ct => (
                <Select.Option key={ct.id} value={ct.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {ct.tenCauTruc}
                    <DeleteOutlined style={{ color: 'red' }} onClick={(e) => { e.stopPropagation(); deleteCauTruc(ct.id); }} />
                  </div>
                </Select.Option>
              ))}
            </Select>
          </div>
        )}

        <Form form={form} onFinish={taoDeThi} layout="vertical">

          <Form.Item name="idMonHoc" label="Chọn môn học" rules={[{ required: true, message: 'Vui lòng chọn môn' }]}>
            <Select style={{ width: 300 }} placeholder="Chọn môn">
              {danhSachMonHoc.map(m => <Select.Option key={m.id} value={m.id}>{m.tenMon}</Select.Option>)}
            </Select>
          </Form.Item>

          <Form.List name="dieuKien" initialValue={[{}]}>
            {(fields, { add, remove }) => (
              <>

                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">

                    <Form.Item {...restField} name={[name, 'idKhoiKienThuc']} rules={[{ required: true, message: 'Thiếu' }]}>
                      <Select placeholder="Khối kiến thức" style={{ width: 150 }}>
                        {danhSachKhoiKienThuc.map(k => <Select.Option key={k.id} value={k.id}>{k.tenKhoi}</Select.Option>)}
                      </Select>
                    </Form.Item>
                    
                    <Form.Item {...restField} name={[name, 'mucDo']} rules={[{ required: true, message: 'Thiếu' }]}>
                      <Select placeholder="Mức độ" style={{ width: 120 }}>
                        {['Dễ', 'Trung bình', 'Khó', 'Rất khó'].map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
                      </Select>
                    </Form.Item>

                    <Form.Item {...restField} name={[name, 'soLuong']} rules={[{ required: true, message: 'Thiếu' }]}>
                      <InputNumber placeholder="Số lượng" min={1} />
                    </Form.Item>

                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                  </Space>
                ))}

                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    Thêm điều kiện cấu trúc
                  </Button>
                </Form.Item>

              </>
            )}
          </Form.List>

          <Space>
            <Button type="primary" htmlType="submit">Tạo đề</Button>
            <Button icon={<SaveOutlined />} onClick={() => setOpenModal(true)}>
              Lưu cấu trúc
            </Button>
          </Space>

        </Form>
      </Card>

      <Card title="Danh sách đề thi đã tạo">
        <List
          dataSource={listDeThiDaTao}
          renderItem={(deThi) => (
            <List.Item>
              <List.Item.Meta 
                title={deThi.tenDeThi} 
                description={`Tổng số câu: ${deThi.danhSachCauHoi.length} câu`} 
              />
              <Button type="link" onClick={() => setDeThiDangXem(deThi)}>Xem chi tiết</Button>
              <Popconfirm
                  key="del"
                  title="Xóa đề thi?" 
                  onConfirm={() => deleteDeThi(deThi.id)}
                  okText="Xóa luôn"
                  cancelText="Hủy"
                >
                  <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
                </Popconfirm>
            </List.Item>
          )}
        />
      </Card>

      <Modal
        title="Lưu cấu trúc đề thi" 
        visible={openModal} 
        onOk={saveCauTruc} 
        onCancel={() => setOpenModal(false)}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Input
          placeholder="VD: Cấu trúc giữa kì môn Web..." 
          value={tenCauTrucMoi} 
          onChange={(e) => setTenCauTrucMoi(e.target.value)} 
        />
      </Modal>

      <Modal 
        title={deThiDangXem?.tenDeThi} 
        visible={!!deThiDangXem} 
        onCancel={() => setDeThiDangXem(null)}
        footer={[
          <Button key="dong" onClick={() => setDeThiDangXem(null)}>
            Đóng
          </Button>
        ]}
        width={800}
      >
        <List
          dataSource={deThiDangXem?.danhSachCauHoi}
          renderItem={(cauHoi, index) => (
            <List.Item>
              <div style={{ width: '100%' }}>

                <div style={{ fontWeight: 'bold', marginBottom: 8 }}>
                  Câu {index + 1}: {cauHoi.noiDung}
                </div>

                <Space>
                  <Tag color="blue">{danhSachMonHoc.find(m => m.id === cauHoi.idMonHoc)?.tenMon}</Tag>
                  <Tag color={cauHoi.mucDo === 'Dễ' ? 'green' : cauHoi.mucDo === 'Trung bình' ? 'blue' : cauHoi.mucDo === 'Khó' ? 'orange' : 'red'}>
                    {cauHoi.mucDo}
                  </Tag>
                </Space>

              </div>
            </List.Item>
          )}
        />
      </Modal>

    </Space>
  );
};

export default QuanLyDeThi;