export interface ITask {
    id: string;
    tenTask: string;
    moTa: string;
    deadline: string;
    mucDoUuTien: 'Cao' | 'Trung bình' | 'Thấp';
    trangThai: 'Cần làm' | 'Đang làm' | 'Hoàn thành';
}