import { type Book } from "../interfaces/book.interface";
// Dữ liệu sản phẩm gửi lên API giỏ hàng
export interface CartItemPayload {
  bookid: string;
  quantity: number;
  unitprice: number;
}

// Thông tin sản phẩm trong giỏ hàng (Redux)
export interface CartItem {
  book: Book;
  quantity: number;
  total: number;
}

// Trạng thái giỏ hàng trong cartSlice
export interface CartState {
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
}

export interface AddToCartResponse {
  success: boolean;
  message: string;
  item: CartItem;
}

export interface GetCartResponse {
  success: boolean;
  items: CartItem[];
}
