import { Button, Form, Input, InputNumber, message, Modal, Popconfirm } from "antd";
import Table from "antd/lib/table/Table";
import { useState } from "react";

const QlSp = () => {
    const [dataSource, setDataSource] = useState([
        { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
        { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
        { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
        { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
        { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
    ]);

    const [dataGoc, setDataGoc] = useState(dataSource);
    
    const [editingProduct, setEditingProduct] = useState<any>(null);

    const handleDelete = (id: any) => {
        const newData = dataGoc.filter((item) => item.id !== id);
        const newDataSource = dataSource.filter((item) => item.id !== id);

        setDataGoc(newData);
        setDataSource(newDataSource);
        message.success("Xóa sản phẩm thành công!");
    };

    const handleEdit = (record: any) => {
        setEditingProduct(record); 
        form.setFieldsValue(record);
        setIsModalOpen(true);
    };

    const danhSachCot = [
        {
            title: 'STT',
            width: 50,
            dataIndex: 'id',
            key: 'id',
            align: 'center',
        },
        {
            title: 'Tên Sản Phẩm',
            width: 300,
            dataIndex: 'name',
            key: 'name',
            align: 'center',
            render: (value: string, record: any) => <div key={record.id}>{value}</div>,
        },
        {
            title: 'Giá',
            width: 100,
            dataIndex: 'price',
            key: 'price',
            align: 'center',
            render: (value: any) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        },
        {
            title: 'Số Lượng',
            width: 100,
            dataIndex: 'quantity',
            key: 'quantity',
            align: 'center',
        },
        {
            title: 'Thao tác',
            width: 150,
            render: (value: any, record: any) => {
                return (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <Button 
                            type="default" 
                            onClick={() => handleEdit(record)}
                        >
                            Sửa
                        </Button>

                        <Popconfirm
                            title="Xác nhận xóa?"
                            onConfirm={() => handleDelete(record.id)}
                        >
                            <Button type="primary" danger>
                                Xóa
                            </Button>
                        </Popconfirm>
                    </div>
                )
            }
        }
    ];

    const Search = (e: any) => {
        const value = e.target.value.toLowerCase();

        const filterData = dataGoc.filter((sp) =>
            sp.name.toLowerCase().includes(value)
        );
        setDataSource(filterData);
    };

    const [form] = Form.useForm();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSaveProduct = (values: any) => {
        if (editingProduct) {
            const updatedData = dataGoc.map((item) => {
                if (item.id === editingProduct.id) {
                    return { ...item, ...values };
                }
                return item;
            });

            setDataGoc(updatedData);
            setDataSource(updatedData);
            message.success("Cập nhật sản phẩm thành công!");
        } 
        else {

            const newId = dataGoc.length > 0 ? Math.max(...dataGoc.map(item => item.id)) + 1 : 1;
            const newProduct = {
                id: newId,
                name: values.name,
                price: values.price,
                quantity: values.quantity
            };

            const updatedData = [...dataGoc, newProduct];
            setDataGoc(updatedData);
            setDataSource(updatedData);
            message.success("Thêm sản phẩm thành công!");
        }

        setIsModalOpen(false);
        setEditingProduct(null);
        form.resetFields();
    };

    return (
        <>
            <div style={{ backgroundColor: "white" }}>
                <div style={{ paddingTop: '18px', paddingLeft: '18px' }}>
                    <h3>Quản lý Sản phẩm</h3>

                    <Button 
                        type="primary" 
                        onClick={() => {
                            setEditingProduct(null);
                            form.resetFields();
                            setIsModalOpen(true);
                        }}
                    >
                        Thêm sản phẩm
                    </Button>
                </div>

                <Input.Search
                    placeholder="Tìm kiếm tên sản phẩm..."
                    onChange={Search}
                    enterButton
                    allowClear
                    style={{ padding: "18px" }}
                />
            </div>

            <Table
                dataSource={dataSource}
                columns={danhSachCot as any}
                rowKey="id" 
            />

            <Modal
                title={editingProduct ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
                visible={isModalOpen}
                onCancel={() => {
                    setIsModalOpen(false);
                    setEditingProduct(null);
                    form.resetFields();
                }}
                onOk={() => form.submit()}
                okText={editingProduct ? "Lưu thay đổi" : "Thêm mới"}
                cancelText="Hủy"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSaveProduct} 
                    initialValues={{ quantity: 1 }}
                >
                    <Form.Item
                        label="Tên sản phẩm"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
                    >
                        <Input placeholder="Nhập tên sản phẩm" />
                    </Form.Item>

                    <Form.Item
                        label="Giá sản phẩm"
                        name="price"
                        rules={[
                            { required: true, message: 'Vui lòng nhập giá!' },
                            { type: 'integer', min: 1, message: 'Giá phải phải là số nguyên dương!' },

                        ]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            precision={0}
                            placeholder="Nhập giá (VNĐ)"
                            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={value => value!.replace(/\$\s?|(,*)/g, '')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Số lượng"
                        name="quantity"
                        rules={[
                            { required: true, message: 'Vui lòng nhập số lượng!' },
                            { type: 'integer', min: 1, message: 'Số lượng phải là số nguyên dương!' }
                        ]}
                    >
                        <InputNumber style={{ width: '100%' }} placeholder="Nhập số lượng" precision={0} />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    )
}
export default QlSp;