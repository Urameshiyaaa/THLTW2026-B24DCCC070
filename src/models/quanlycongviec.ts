import { useState, useEffect } from 'react';
import { message } from 'antd';
import { ITask } from '@/services/QuanLyCongViec/typing';

export default () => {
	const [listTask, setListTask] = useState<ITask[]>([]);
	const [taskHienTai, setTaskHienTai] = useState<ITask | undefined>();
	const [edit, setEdit] = useState<boolean>(false);
	const [visibleForm, setVisibleForm] = useState<boolean>(false);
	const [trangThaiDefault, setTrangThaiDefault] = useState<ITask['trangThai']>('Cần làm');

	const getData = () => {
		try {
			const dataLocal = localStorage.getItem('quanlycongviec');
			if (dataLocal) {
				setListTask(JSON.parse(dataLocal));
			} 
			else {
				setListTask([]);
			}
		} 
		catch (error) {
			console.error('Fail lấy dữ liệu từ localStorage', error);
			setListTask([]);
		}
	};

	const saveData = (data: ITask[]) => {
		localStorage.setItem('quanlycongviec', JSON.stringify(data));
		setListTask(data);
	};

	const addTask = (task: Omit<ITask, 'id'>) => {
		const newTask: ITask = {
			...task,
			id: Date.now().toString(),
		};
		const newData = [...listTask, newTask];
		saveData(newData);
		message.success('Thêm task thành công!');
		setVisibleForm(false);
	};

	const editTask = (id: string, dataUpdate: Partial<ITask>) => {
		const newData = listTask.map((item) =>
			item.id === id ? { ...item, ...dataUpdate } : item
		);
		saveData(newData);
		message.success('Cập nhật task thành công!');
		setVisibleForm(false);
	};

	const deleteTask = (id: string) => {
		const newData = listTask.filter((item) => item.id !== id);
		saveData(newData);
		message.success('Xóa task thành công!');
	};

	const updateStatus = (id: string, trangThaiMoi: ITask['trangThai']) => {
		const newData = listTask.map((item) =>
			item.id === id ? { ...item, trangThai: trangThaiMoi } : item
		);
		saveData(newData);
	};

	useEffect(() => {
		getData();
	}, []);

	return {
		listTask,
		getData,
		saveData,
		addTask,
		editTask,
		deleteTask,
		updateStatus,
		taskHienTai,
		setTaskHienTai,
		edit,
		setEdit,
		visibleForm,
		setVisibleForm,
		trangThaiDefault,
		setTrangThaiDefault,
	};
};
