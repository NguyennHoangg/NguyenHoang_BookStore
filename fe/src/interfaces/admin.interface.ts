// Trạng thái đơn hàng trong trang Admin
export type OrderStatus = "pending" | "processing" | "shipping" | "delivered" | "cancelled";

// Chỉ số thống kê trên Dashboard Admin
export interface AdminMetric {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
}

// Thông tin khách hàng (Admin)
export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  status: "active" | "inactive";
}

// Thông tin đơn hàng (Admin)
export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  itemCount: number;
  amount: number;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: "cod" | "banking" | "card";
}

// Thông tin sách quản lý trong kho (Admin)
export interface ManagedBook {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "inactive";
}

// Thông tin tác giả (Admin)
export interface Author {
  id: string;
  name: string;
  country: string;
  birthYear: number;
  bookCount: number;
}

// Thông tin nhà xuất bản (Admin)
export interface Publisher {
  id: string;
  name: string;
  headquarters: string;
  establishedYear: number;
  publishedTitles: number;
}
