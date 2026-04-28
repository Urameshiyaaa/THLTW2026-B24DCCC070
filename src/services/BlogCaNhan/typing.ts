export interface The {
  id: string;
  ten: string;
}

export interface BaiViet {
  id: string;
  tieuDe: string;
  slug: string;
  tomTat: string;
  noiDung: string;
  anhDaiDien: string;
  ngayTao: string;
  ngayCapNhat: string;
  luotXem: number;
  tagIds: string[];
  trangThai: 'Draft' | 'Published';
}

export interface TacGia {
  ten: string;
  anhDaiDien: string;
  tieuSu: string;
  kyNang: string[];
  mangXaHoi: {
    facebook?: string;
    github?: string;
  };
}