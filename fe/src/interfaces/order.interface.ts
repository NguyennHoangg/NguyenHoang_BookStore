// Thông tin sản phẩm trong đơn hàng
export interface OrderItem {
  bookid: string;
  quantity: number;
  price: number;
  discount: number;
}

// Dữ liệu gửi lên khi tạo đơn hàng mới
export interface CreateOrderRequest {
  items: OrderItem[];
  note?: string;
}

// Phản hồi API đơn hàng
export interface OrderResponse {
  success: boolean;
  cartid: string;
  createdat: string;
  totalamount: number;
  items: OrderItem[];
  note?: string;
}
