import { LoaiBaiTap, TrangThaiBuoiTap, LoaiMucTieu, TrangThaiMucTieu, NhomCo, MucDoKho, } from './constant';
import { BuoiTap, ChiSoSucKhoe, MucTieu, BaiTap } from './typing';
import moment from 'moment';

const today = moment().format('YYYY-MM-DD');

export const mockBuoiTap: BuoiTap[] = [
  {
    id: '1',
    ngayTap: today,
    loaiBaiTap: LoaiBaiTap.Cardio,
    thoiLuong: 30,
    calo: 300,
    ghiChu: 'Chạy bộ',
    trangThai: TrangThaiBuoiTap.HoanThanh,
  },
  {
    id: '2',
    ngayTap: moment().subtract(1, 'days').format('YYYY-MM-DD'),
    loaiBaiTap: LoaiBaiTap.Strength,
    thoiLuong: 45,
    calo: 400,
    ghiChu: 'Tập ngực và tay sau',
    trangThai: TrangThaiBuoiTap.HoanThanh,
  },
  {
    id: '3',
    ngayTap: moment().subtract(5, 'days').format('YYYY-MM-DD'),
    loaiBaiTap: LoaiBaiTap.Yoga,
    thoiLuong: 30,
    calo: 0,
    ghiChu: 'Mưa nên nghỉ',
    trangThai: TrangThaiBuoiTap.BoLo,
  },
];

export const mockChiSoSucKhoe: ChiSoSucKhoe[] = [
  {
    id: '1',
    ngay: today,
    canNang: 66,
    chieuCao: 170,
    nhipTimLucNghi: 66,
    gioNgu: 6,
  },
  {
    id: '2',
    ngay: moment().subtract(7, 'days').format('YYYY-MM-DD'),
    canNang: 65,
    chieuCao: 170,
    nhipTimLucNghi: 67,
    gioNgu: 5,
  },
  {
    id: '3',
    ngay: moment().subtract(14, 'days').format('YYYY-MM-DD'),
    canNang: 64,
    chieuCao: 170,
    nhipTimLucNghi: 69,
    gioNgu: 5.5,
  },
];

export const mockMucTieu: MucTieu[] = [
  {
    id: '1',
    tenMucTieu: 'Độ body trước Chào tân D26',
    loaiMucTieu: LoaiMucTieu.TangCo,
    giaTriMucTieu: 100, 
    giaTriHienTai: 66,
    deadline: moment().add(30, 'days').format('YYYY-MM-DD'),
    trangThai: TrangThaiMucTieu.DangThucHien,
  },
  {
    id: '2',
    tenMucTieu: 'Unlock Front Lever',
    loaiMucTieu: LoaiMucTieu.CaiThienSucBen,
    giaTriMucTieu: 7, 
    giaTriHienTai: 5, 
    deadline: moment().add(14, 'days').format('YYYY-MM-DD'),
    trangThai: TrangThaiMucTieu.DangThucHien,
  },
  {
    id: '3',
    tenMucTieu: 'Tăng cơ ngực',
    loaiMucTieu: LoaiMucTieu.TangCo,
    giaTriMucTieu: 100,
    giaTriHienTai: 100,
    deadline: moment().subtract(2, 'days').format('YYYY-MM-DD'),
    trangThai: TrangThaiMucTieu.DaDat,
  },
];

export const mockBaiTap: BaiTap[] = [
  {
    id: '1',
    tenBaiTap: 'Push-up',
    nhomCo: NhomCo.Chest,
    mucDoKho: MucDoKho.De,
    moTaNgan: 'Bài tập cơ bản phát triển cơ ngực và tay sau',
    caloTrungBinhGio: 350,
    huongDanThucHien: '1. Vào tư thế Plank cao.\n2. Hạ thân người xuống cho đến khi ngực gần chạm sàn.\n3. Đẩy mạnh người lên vị trí ban đầu.\n4. Giữ thẳng lưng trong suốt quá trình.',
  },
  {
    id: '2',
    tenBaiTap: 'Squat',
    nhomCo: NhomCo.Legs,
    mucDoKho: MucDoKho.De,
    moTaNgan: 'Phát triển toàn diện thân dưới, đặc biệt là đùi và mông',
    caloTrungBinhGio: 400,
    huongDanThucHien: '1. Đứng thẳng, hai chân rộng bằng vai.\n2. Hạ hông xuống như đang ngồi vào ghế.\n3. Giữ lưng thẳng, đầu gối không vượt quá mũi chân.\n4. Đứng lên vị trí ban đầu.',
  },
  {
    id: '3',
    tenBaiTap: 'Pull-up',
    nhomCo: NhomCo.Back,
    mucDoKho: MucDoKho.Kho,
    moTaNgan: 'Bài tập tốt nhất để phát triển cơ xô và lưng trên',
    caloTrungBinhGio: 450,
    huongDanThucHien: '1. Treo người trên xà đơn, hai tay nắm rộng hơn vai.\n2. Kéo người lên cho đến khi cằm vượt qua xà.\n3. Hạ người xuống có kiểm soát.',
  },
  {
    id: '4',
    tenBaiTap: 'Plank',
    nhomCo: NhomCo.Core,
    mucDoKho: MucDoKho.De,
    moTaNgan: 'Tăng cường sức mạnh vùng lõi (Core)',
    caloTrungBinhGio: 250,
    huongDanThucHien: '1. Nằm sấp, chống người bằng khuỷu tay và mũi chân.\n2. Giữ thân người thành một đường thẳng từ đầu đến gót chân.\n3. Gồng chặt cơ bụng và giữ tư thế càng lâu càng tốt.',
  },
];
