import { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Select, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import FormCongViec from './components/FormCongViec';
import { ITask } from '@/services/QuanLyCongViec/typing';

const { Option } = Select;

const DanhSachCongViec = () => {
	const { listTask, setTaskHienTai, setEdit, visibleForm, setVisibleForm, deleteTask, setTrangThaiDefault, edit } = useModel('quanlycongviec');

	const [search, setSearch] = useState('');
	const [statusFilter, setStatusFilter] = useState<string>('Tất cả');

	const dataFiltered = listTask.filter((item: ITask) => {
		const filtName = (item.tenTask || '').toLowerCase().includes(search.toLowerCase());
		const filtStatus = statusFilter === 'Tất cả' || item.trangThai === statusFilter;
		return filtName && filtStatus;
	});

	const listCot = [
		{
			title: 'Tên công việc',
			dataIndex: 'tenTask',
			key: 'tenTask',
			render: (text: string) => <strong>{text}</strong>,
		},
		{
			title: 'Mô tả',
			dataIndex: 'moTa',
			key: 'moTa',
			ellipsis: true,
		},
		{
			title: 'Hạn chót',
			dataIndex: 'deadline',
			key: 'deadline',
			align: 'center',
			sorter: (a: ITask, b: ITask) => {
				if (!a.deadline) return -1;
				if (!b.deadline) return 1;
				return moment(a.deadline).valueOf() - moment(b.deadline).valueOf();
			},
			render: (val: string) => (val ? moment(val).format('DD/MM/YYYY HH:mm') : ''),
		},
		{
			title: 'Mức độ',
			dataIndex: 'mucDoUuTien',
			key: 'mucDoUuTien',
			align: 'center',
			render: (val: string) => {
				let color = 'blue';
				if (val === 'Cao') color = 'red';
				if (val === 'Trung bình') color = 'orange';
				if (val === 'Thấp') color = 'green';
				return <Tag color={color}>{val}</Tag>;
			},
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			align: 'center',
			render: (val: string) => {
				let color = 'default';
				if (val === 'Cần làm') color = 'processing';
				if (val === 'Đang làm') color = 'warning';
				if (val === 'Hoàn thành') color = 'success';
				return <Tag color={color}>{val}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'action',
			align: 'center',
			render: (_, record: ITask) => (
				<Space size='middle'>
					<Button
						type='primary'
						icon={<EditOutlined />}
						size='small'
						onClick={() => {
							setTaskHienTai(record);
							setEdit(true);
							setVisibleForm(true);
						}}
					/>
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa công việc này?'
						onConfirm={() => deleteTask(record.id)}
						okText='Đồng ý'
						cancelText='Hủy'
					>
						<Button type='primary' danger icon={<DeleteOutlined />} size='small' />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
				<h2>Danh sách công việc</h2>
				<Button
					type='primary'
					icon={<PlusOutlined />}
					onClick={() => {
						setTaskHienTai(undefined);
						setEdit(false);
						setTrangThaiDefault('Cần làm');
						setVisibleForm(true);
					}}
				>
					Thêm công việc
				</Button>
			</div>

			<Space style={{ marginBottom: 16 }}>
				<Input
					placeholder='Tìm kiếm tên công việc'
					prefix={<SearchOutlined />}
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					style={{ width: 250 }}
				/>
				<Select
					value={statusFilter}
					onChange={setStatusFilter}
					style={{ width: 150 }}
				>
					<Option value='Tất cả'>Tất cả trạng thái</Option>
					<Option value='Cần làm'>Cần làm</Option>
					<Option value='Đang làm'>Đang làm</Option>
					<Option value='Hoàn thành'>Hoàn thành</Option>
				</Select>
			</Space>

			<Table
				columns={listCot}
				dataSource={dataFiltered}
				rowKey='id'
				pagination={{ pageSize: 10 }}
			/>

			<Modal
				title={edit ? 'Chỉnh sửa task' : 'Thêm task mới'}
				visible={visibleForm}
				onCancel={() => setVisibleForm(false)}
				footer={null}
				destroyOnClose
				width={600}
			>
				<FormCongViec />
			</Modal>
		</div>
	);
};

export default DanhSachCongViec;
