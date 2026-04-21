import { The, BaiViet, TacGia } from "./typing";

const Tags: The[] = [
  { id: 'tag1', ten: 'Hành động' },
  { id: 'tag2', ten: 'Phiêu lưu' },
  { id: 'tag3', ten: 'Shounen' },
  { id: 'tag4', ten: 'Slice of Life' },
  { id: 'tag5', ten: 'Isekai' },
];

const Articles: BaiViet[] = [
  {
    id: 'bv1',
    tieuDe: 'Top 5 Anime Isekai đáng xem nhất năm 2024',
    slug: 'top-5-anime-isekai-dang-xem-nhat-2024',
    tomTat: 'Khám phá những thế giới mới đầy huyền ảo và kịch tính với danh sách Anime Isekai hot nhất hiện nay.',
    noiDung: '# Thế giới Isekai đầy lôi cuốn\n\nIsekai luôn là một trong những thể loại được yêu thích nhất...\n\n## 1. Mushoku Tensei\n\nMột tác phẩm kinh điển về sự tái sinh và nỗ lực.\n\n## 2. Re:Zero\n\nCuộc hành trình đầy nước mắt và sự kiên trì của Subaru.',
    anhDaiDien: 'https://images.unsplash.com/photo-1578632738981-43c9ad4698d8?q=80&w=2070&auto=format&fit=crop',
    ngayTao: new Date(Date.now() - 86400000 * 1).toISOString(),
    ngayCapNhat: new Date(Date.now() - 86400000 * 1).toISOString(),
    luotXem: 1250,
    tagIds: ['tag5', 'tag2'],
    trangThai: 'Published'
  },
  {
    id: 'bv2',
    tieuDe: 'Review: Attack on Titan - Hồi kết của một huyền thoại',
    slug: 'review-attack-on-titan-hoi-ket-cua-mot-huyen-thoai',
    tomTat: 'Nhìn lại hành trình 10 năm của Eren Yeager và những bài học sâu sắc về tự do, hận thù.',
    noiDung: '# Sự kết thúc của một kỷ nguyên\n\nAttack on Titan đã chính thức khép lại, để lại bao cảm xúc cho người xem...\n\n## Cốt truyện đỉnh cao\n\nHajime Isayama đã xây dựng một thế giới vô cùng tàn khốc nhưng đầy tính nhân văn.',
    anhDaiDien: 'https://images.unsplash.com/photo-1541562232579-512a21359920?q=80&w=1974&auto=format&fit=crop',
    ngayTao: new Date(Date.now() - 86400000 * 3).toISOString(),
    ngayCapNhat: new Date(Date.now() - 86400000 * 3).toISOString(),
    luotXem: 4500,
    tagIds: ['tag1', 'tag3'],
    trangThai: 'Published'
  },
  {
    id: 'bv3',
    tieuDe: 'Sức hút từ những bộ Anime Slice of Life nhẹ nhàng',
    slug: 'suc-hut-tu-nhung-bo-anime-slice-of-life-nhe-nhang',
    tomTat: 'Đôi khi chúng ta chỉ cần một chút bình yên sau những giờ học tập và làm việc căng thẳng.',
    noiDung: '# Chữa lành tâm hồn bằng Anime\n\nNhững bộ phim nhẹ nhàng như Frieren hay Yuru Camp mang lại cảm giác dễ chịu...\n\n## Tại sao chúng ta lại yêu thích chúng?\n\nVì chúng phản ánh những điều giản đơn nhưng quý giá trong cuộc sống.',
    anhDaiDien: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1974&auto=format&fit=crop',
    ngayTao: new Date(Date.now() - 86400000 * 5).toISOString(),
    ngayCapNhat: new Date(Date.now() - 86400000 * 5).toISOString(),
    luotXem: 890,
    tagIds: ['tag4'],
    trangThai: 'Draft'
  }
];

const Profile: TacGia = {
  ten: 'Otaku Romcom',
  anhDaiDien: 'https://i.ytimg.com/vi/0xes_TAF5Lo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDGq1VwSwkJ6ejLy3UKwOpwzkTlpg',
  tieuSu: 'Đam mê Anime từ nhỏ, thích review phim và bàn luận về giả thuyết trong các bộ Shounen. Mong muốn xây dựng một cộng đồng yêu thích văn hóa Nhật Bản.',
  kyNang: ['Review Anime', 'Dịch thuật', 'Viết lách', 'Sưu tầm Figure'],
  mangXaHoi: {
    facebook: 'https://facebook.com',
    github: 'https://github.com',
  }
};

const StorageKeys = {
  TAGS: 'blog_tags',
  ARTICLES: 'blog_articles',
  PROFILE: 'blog_profile'
};

export { Tags, Articles, Profile, StorageKeys, The, TacGia, BaiViet };

