declare module SanPhamMau {
	export interface Record {
		id: number;
		name: string;
		category: string;
		price: number;
		quantity: number;
	}
}
declare module DonHangMau {
    export interface Record {
        id: string;
        customerName: string;
        phone: string;
        address: string;
        products: {productId: number; productName: string; quantity: number; price: number}[];
        totalAmount: number;
        status: string;
        createdAt: string;
    }
}