import { Card, Col, Row, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ProjectOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';

const Dashboard = () => {
	const { listTask } = useModel('quanlycongviec');

	const tongSoTask = listTask.length;
	const soTaskHoanThanh = listTask.filter((task) => task.trangThai === 'Hoàn thành',).length;
	
	const now = moment();
	const soTaskQuaHan = listTask.filter(
		(task) => task.trangThai !== 'Hoàn thành' && task.deadline && moment(task.deadline).isBefore(now),
	).length;

	return (
		<div style={{ padding: 24 }}>
			<h2 style={{ marginBottom: 24 }}>Thống Kê Công Việc</h2>
			<Row gutter={[16, 16]}>

				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Tổng số task'
							value={tongSoTask}
							prefix={<ProjectOutlined style={{ color: '#1890ff' }} />}
							valueStyle={{ color: '#1890ff' }}
						/>
					</Card>
				</Col>

				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Task hoàn thành'
							value={soTaskHoanThanh}
							prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
							valueStyle={{ color: '#52c41a' }}
							suffix={`/ ${tongSoTask}`}
						/>
					</Card>
				</Col>

				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Task quá hạn'
							value={soTaskQuaHan}
							prefix={<ClockCircleOutlined style={{ color: '#ff4d4f' }} />}
							valueStyle={{ color: '#ff4d4f' }}
						/>
					</Card>
				</Col>

			</Row>
		</div>
	);
};

export default Dashboard;
