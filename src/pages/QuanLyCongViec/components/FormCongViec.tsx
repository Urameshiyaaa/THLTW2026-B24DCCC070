import { useEffect } from 'react';
import { Form, Input, DatePicker, Select, Button, Row, Col } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';

const { Option } = Select;

const FormCongViec = () => {
	const [form] = Form.useForm();
	const { taskHienTai, edit, setVisibleForm, addTask, editTask, trangThaiDefault, } = useModel('quanlycongviec');

	useEffect(() => {
		if (edit && taskHienTai) {
			form.setFieldsValue({
				...taskHienTai,
				deadline: taskHienTai.deadline ? moment(taskHienTai.deadline) : undefined,
			});
		} 
		else {
			form.resetFields();
			form.setFieldsValue({
				trangThai: trangThaiDefault || 'Cần làm',
				mucDoUuTien: 'Trung bình',
			});
		}
	}, [edit, taskHienTai, form, trangThaiDefault]);

	const onFinish = (values: any) => {
		const dataSubmit = {
			...values,
			deadline: values.deadline ? values.deadline.toISOString() : undefined,
		};

		if (edit && taskHienTai) {
			editTask(taskHienTai.id, dataSubmit);
		} 
		else {
			addTask(dataSubmit);
		}
	};

	return (
		<Form form={form} layout='vertical' onFinish={onFinish}>
			<Form.Item
				name='tenTask'
				label='Tên task'
				rules={[{ required: true, message: 'Vui lòng nhập tên task!' }]}
			>
				<Input placeholder='Nhập tên công việc' />
			</Form.Item>

			<Form.Item name='moTa' label='Mô tả'>
				<Input.TextArea rows={3} placeholder='Nhập mô tả chi tiết' />
			</Form.Item>

			<Row gutter={16}>
				<Col span={12}>
					<Form.Item
						name='deadline'
						label='Hạn chót'
						rules={[{ required: true, message: 'Vui lòng chọn hạn chót!' }]}
					>
						<DatePicker
							style={{ width: '100%' }}
							format='DD/MM/YYYY HH:mm'
							showTime
							placeholder='Chọn hạn chót'
						/>
					</Form.Item>
				</Col>

				<Col span={12}>
					<Form.Item
						name='mucDoUuTien'
						label='Mức độ ưu tiên'
						rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
					>
						<Select placeholder='Chọn mức độ ưu tiên'>
							<Option value='Cao'>Cao</Option>
							<Option value='Trung bình'>Trung bình</Option>
							<Option value='Thấp'>Thấp</Option>
						</Select>
					</Form.Item>
				</Col>
			</Row>

			<Row gutter={16}>
				<Col span={12}>
					<Form.Item
						name='trangThai'
						label='Trạng thái'
						rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
					>
						<Select placeholder='Chọn trạng thái'>
							<Option value='Cần làm'>Cần làm</Option>
							<Option value='Đang làm'>Đang làm</Option>
							<Option value='Hoàn thành'>Hoàn thành</Option>
						</Select>
					</Form.Item>
				</Col>
			</Row>

			<Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
				<Button style={{ marginRight: 8 }} onClick={() => setVisibleForm(false)}>
					Hủy
				</Button>
				
				<Button type='primary' htmlType='submit'>
					{edit ? 'Cập nhật' : 'Thêm mới'}
				</Button>
			</Form.Item>
		</Form>
	);
};

export default FormCongViec;
