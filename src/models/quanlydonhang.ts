import { useState, useEffect } from 'react';



const sanPhamMau: SanPhamMau.Record[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
];

const donHangMau: DonHangMau.Record[] = [
  { 
    id: 'DH001', 
    customerName: 'Nguyễn Văn A', 
    phone: '0912345678', 
    address: '123 Nguyễn Huệ, Q1, TP.HCM', 
    products: [{ productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 }], 
    totalAmount: 25000000, 
    status: 'Chờ xử lý', 
    createdAt: '2024-01-15' 
  }
];

export default () => {
  const [danhSachSanPham, setDanhSachSanPham] = useState(() => {
    const daLuu = localStorage.getItem('danhSachSanPham');
    return daLuu ? JSON.parse(daLuu) : sanPhamMau;
  });

  const [danhSachDonHang, setDanhSachDonHang] = useState(() => {
    const daLuu = localStorage.getItem('danhSachDonHang');
    return daLuu ? JSON.parse(daLuu) : donHangMau;
  });

  useEffect(() => {
    localStorage.setItem('danhSachSanPham', JSON.stringify(danhSachSanPham));
  }, [danhSachSanPham]);

  useEffect(() => {
    localStorage.setItem('danhSachDonHang', JSON.stringify(danhSachDonHang));
  }, [danhSachDonHang]);


  const suaSanPham = (sanPhamMoi: SanPhamMau.Record) => {
    const dsMoi = danhSachSanPham.map((sp: SanPhamMau.Record) => 
      sp.id === sanPhamMoi.id ? sanPhamMoi : sp
    );
    setDanhSachSanPham(dsMoi);
  };


  const taoDonHang = (donHang: DonHangMau.Record) => {
    setDanhSachDonHang([donHang, ...danhSachDonHang]);
  };


  const capNhatTrangThaiDon = (maDonHang: DonHangMau.Record['id'], trangThaiMoi: string) => {
    const donHangCu = danhSachDonHang.find((dh: DonHangMau.Record) => dh.id === maDonHang);
    if (!donHangCu) return;

    const trangThaiCu = donHangCu.status;

    const dsDonMoi = danhSachDonHang.map((dh: DonHangMau.Record) => 
      dh.id === maDonHang ? {...dh, status: trangThaiMoi} : dh
    );
    setDanhSachDonHang(dsDonMoi);

    let dsSpUpdate = [...danhSachSanPham];
    
    if(trangThaiMoi === 'Hoàn thành' && trangThaiCu !== 'Hoàn thành') {
      donHangCu.products.forEach((item: DonHangMau.Record['products'][0]) => {
        const idx = dsSpUpdate.findIndex(sp => sp.id === item.productId);
        if (idx > -1) {
          dsSpUpdate[idx] = {...dsSpUpdate[idx], quantity: Math.max(0, dsSpUpdate[idx].quantity - item.quantity)};
        }
      });
      setDanhSachSanPham(dsSpUpdate);
      debugger
    }
    
    if (trangThaiMoi === 'Đã hủy' && trangThaiCu === 'Hoàn thành') {
      donHangCu.products.forEach((item: DonHangMau.Record['products'][0]) => {
        const idx = dsSpUpdate.findIndex(sp => sp.id === item.productId);
        if(idx > -1){
          dsSpUpdate[idx] = {...dsSpUpdate[idx], quantity: dsSpUpdate[idx].quantity + item.quantity};
        }
      });
      setDanhSachSanPham(dsSpUpdate);
      debugger
    }
  };

  return {
    danhSachSanPham,
    danhSachDonHang,
    suaSanPham,
    taoDonHang,
    capNhatTrangThaiDon,
  };
}