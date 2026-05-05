import { useModel } from 'umi';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Col, Row, Tag, Button, Modal } from 'antd';
import { PlusOutlined, ClockCircleOutlined } from '@ant-design/icons';
import moment from 'moment';
import FormCongViec from './components/FormCongViec';
import { ITask } from '@/services/QuanLyCongViec/typing';

const listCot = [
	{ id: 'Cần làm', title: 'Cần làm', color: '#f0f2f5' },
	{ id: 'Đang làm', title: 'Đang làm', color: '#e6f7ff' },
	{ id: 'Hoàn thành', title: 'Hoàn thành', color: '#f6ffed' },
];

const KanbanBoard = () => {
	const { listTask, updateStatus, setTaskHienTai, setEdit, visibleForm, setVisibleForm, setTrangThaiDefault, edit } = useModel('quanlycongviec');

	const onDragEnd = (result: DropResult) => {
		const { destination, source, draggableId } = result;

		if (!destination) return;
		if (destination.droppableId === source.droppableId && destination.index === source.index) {
			return;
		}

		updateStatus(draggableId, destination.droppableId as ITask['trangThai']);
	};

	const addNewForm = (trangThai: ITask['trangThai'] | string) => {
		setTaskHienTai(undefined);
		setEdit(false);
		setTrangThaiDefault(trangThai as ITask['trangThai']);
		setVisibleForm(true);
	};

	const editForm = (task: ITask) => {
		setTaskHienTai(task);
		setEdit(true);
		setVisibleForm(true);
	};

	const priorityTag = (pri: string) => {
		let color = 'blue';
		if (pri === 'Cao') color = 'red';
		if (pri === 'Trung bình') color = 'orange';
		if (pri === 'Thấp') color = 'green';
		return <Tag color={color}>{pri}</Tag>;
	};

	return (
		<div style={{ padding: 24, minHeight: '100vh' }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
				<h2>Kanban Board</h2>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => addNewForm('Cần làm')}>
					Thêm công việc
				</Button>
			</div>

			<DragDropContext onDragEnd={onDragEnd}>
				<Row gutter={[16, 16]} style={{ flexWrap: 'nowrap', overflowX: 'auto' }}>
					{listCot.map((col) => {
						const tasks = listTask.filter((task) => task.trangThai === col.id);

						return (
							<Col key={col.id} style={{ minWidth: 350, flex: 1 }}>
								<div style={{ background: col.color, padding: 16, borderRadius: 8, minHeight: 500 }}>

									<h3 style={{ marginBottom: 16 }}>
										{col.title} <Tag color="blue">{tasks.length}</Tag>
									</h3>

									<Droppable droppableId={col.id}>
										{(provided) => (
											<div
												ref={provided.innerRef}
												{...provided.droppableProps}
												style={{ minHeight: 400 }}
											>
												{tasks.map((task, index) => (
													<Draggable key={task.id} draggableId={task.id} index={index}>
														{(providedDraggable) => (
															<div
																ref={providedDraggable.innerRef}
																{...providedDraggable.draggableProps}
																{...providedDraggable.dragHandleProps}
																style={{
																	...providedDraggable.draggableProps.style,
																	marginBottom: 16,
																}}
																onClick={() => editForm(task)}
															>
																<Card size='small' hoverable style={{ borderRadius: 8 }}>

																	<div style={{ display: 'flex', justifyContent: 'space-between' }}>
																		<strong>{task.tenTask}</strong>
																		{priorityTag(task.mucDoUuTien)}
																	</div>

																	<div style={{ marginTop: 8, color: '#8c8c8c', fontSize: 12 }}>
																		{task.moTa && <div style={{ marginBottom: 8 }}>{task.moTa}</div>}
																		{task.deadline && (
																			<div>
																				<ClockCircleOutlined /> {moment(task.deadline).format('DD/MM/YYYY HH:mm')}
																			</div>
																		)}
																	</div>

																</Card>
															</div>
														)}
													</Draggable>
												))}
												{provided.placeholder}
											</div>
										)}
									</Droppable>
								</div>
							</Col>
						);
					})}
				</Row>
			</DragDropContext>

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

export default KanbanBoard;
