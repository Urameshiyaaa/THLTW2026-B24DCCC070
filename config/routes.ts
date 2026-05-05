export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	{
		path: '/dat-hang',
		name: 'Đặt hàng',
		icon: 'AppstoreAddOutlined',
		routes: [
			{
				path: 'quan-ly-san-pham',
				name: 'Quản lý sản phẩm',
				component: './QuanLySanPham',
			},
			{
				path: 'quan-ly-don-hang',
				name: 'Quản lý đơn hàng',
				component: './QuanLyDonHang',
			},
		],
	},
	
	
	{
		path: '/quan-ly-hoc-tap',
		name: 'Học tập',
		icon: 'BookOutlined',
		routes: [
			{
				path: 'quan-ly-hoc-tap',
				name: 'Quản lý học tập',
				component: './QuanLyHocTap',
			},
			{
				path: 'quan-ly-ngan-hang-cau-hoi-tu-luan',
				name: 'Quản lý NH câu hỏi TL',
				routes: [
					{
						path: 'quan-ly-cau-hoi',
						name: 'Quản lý học tập',
						component: './QuanLyCauHoi',
					},
					{
						path: 'quan-ly-de-thi',
						name: 'Quản lý đề thi',
						component: './QuanLyDeThi',
					},		
				]
			},		
		]
	},
	{
		path: '/game',
		name: 'Game',
		icon: 'ControlOutlined',
		routes: [
			{
				path: 'random-number-game',
				name: 'Trò chơi đoán số',
				component: './Game',
			},
			{
				path: 'tro-choi-oan-tu-ti',
				name: 'Trò chơi oẳn tù tì',
				component: './OanTuTiGame',
			},		
		]
	},
	{
		path: '/booking-service',
		name: 'Dịch vụ đặt lịch',
		icon: 'ScheduleOutlined',
		routes: [
			{
				path: 'quan-ly-lich-hen',
				name: 'Quản lý lịch hẹn',
				component: './BookingService/QuanLyLichHen',
			},
			{
				path: 'nhan-vien',
				name: 'Nhân viên & Dịch vụ',
				component: './BookingService/NhanVien',
			},	
			{
				path: 'feedback',
				name: 'Đánh giá & Phản hồi',
				component: './BookingService/Feedback',
			},	
			{
				path: 'report',
				name: 'Thống kê',
				component: './BookingService/Report',
			},				
		]
	},
	{
		path: '/quan-ly-van-bang',
		name: 'Quản lý sổ văn bằng',
		icon: 'ReadOutlined',
		component: './QuanLySoVanBang',
	},
	{
		path: '/quan-ly-clb',
		name: 'Quản lý câu lạc bộ',
		icon: 'TeamOutlined',
		component: './QuanLyCLB',
	},
	{
		path: '/ke-hoach-du-lich',
		name: 'Kế hoạch du lịch',
		icon: 'RocketOutlined',
		component: './KeHoachDuLich/layout',
		routes: [
			{
				path: 'trang-chu',
				name: 'Khám phá điểm đến',
				component: './KeHoachDuLich',
			},
			{
				path: 'lich-trinh',
				name: 'Lịch trình',
				component: './KeHoachDuLich/LichTrinh',
			},
			{
				path: 'ngan-sach',
				name: 'Ngân sách',
				component: './KeHoachDuLich/NganSach',
			},
			{
				path: 'admin',
				name: 'Admin',
				component: './KeHoachDuLich/Admin',
			},
		],
	},
	{
		path: '/quan-ly-khoa-hoc',
		name: 'Quản lý khóa học online',
		icon: 'ContainerOutlined',
		component: './QuanLyKhoaHoc',
	},
	{
		path: '/blog',
		name: 'Blog cá nhân',
		icon: 'EditOutlined',
		routes: [
			{
				path: 'trang-chu',
				name: 'Trang chủ',
				component: './BlogCaNhan/TrangChu',
			},
			{
				path: 'chi-tiet-bai-viet/:slug',
				name: 'Chi tiết bài viết',
				component: './BlogCaNhan/ChiTietBaiViet',
				hideInMenu: true,
			},
			{
				path: 'gioi-thieu',
				name: 'Giới thiệu',
				component: './BlogCaNhan/GioiThieu',
			},
			{
				path: 'quan-ly-bai-viet',
				name: 'Quản lý bài viết',
				component: './BlogCaNhan/QuanLyBaiViet',
			},
			{
				path: 'quan-ly-the',
				name: 'Quản lý thẻ',
				component: './BlogCaNhan/QuanLyThe',
			},
		]
	},
	{
		path: '/quan-ly-suc-khoe',
		name: 'Quản lý sức khỏe',
		icon: 'HeartOutlined',
		routes: [
			{
				path: 'trang-chu',
				name: 'Trang chủ',
				component: './QuanLySucKhoe/TrangChu',
			},
			{
				path: 'nhat-ky-tap-luyen',
				name: 'Nhật ký tập luyện',
				component: './QuanLySucKhoe/NhatKyTapLuyen',
			},
			{
				path: 'chi-so-suc-khoe',
				name: 'Chỉ số sức khỏe',
				component: './QuanLySucKhoe/NhatKySucKhoe',
			},
			{
				path: 'muc-tieu',
				name: 'Mục tiêu sức khỏe',
				component: './QuanLySucKhoe/QuanLyMucTieu',
			},
			{
				path: 'thu-vien-bai-tap',
				name: 'Thư viện bài tập',
				component: './QuanLySucKhoe/ThuVienBaiTap',
			},
		]
	},
	{
		path: '/quan-ly-cong-viec',
		name: 'Quản lý công việc',
		icon: 'ProjectOutlined',
		routes: [
			{
				path: 'dashboard',
				name: 'Dashboard',
				component: './QuanLyCongViec/Dashboard',
			},
			{
				path: 'kanban',
				name: 'Kanban Board',
				component: './QuanLyCongViec/KanbanBoard',
			},
			{
				path: 'danh-sach',
				name: 'Danh sách công việc',
				component: './QuanLyCongViec/DanhSachCongViec',
			},
		]
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
