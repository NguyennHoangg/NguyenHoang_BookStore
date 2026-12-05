// Dữ liệu gửi lên khi đăng nhập
export interface LoginPayload {
  email: string;
  password?: string;
}

// Dữ liệu gửi lên khi đăng ký tài khoản
export interface RegisterPayload {
  identifier: "EMAIL" | "PHONE";
  identifierValue: string;
  password?: string;
  fullName: string;
}

// Phản hồi từ API đăng nhập / đăng ký
export interface AuthResponse {
  success: boolean;
  data: {
    id: string | number;
    email: string;
    fullname: string;
    role: string;
    phone: string;
    address: string;
    dob: string;
    gender: string;
    isactive: boolean;
  };
  token: {
    accessToken: string;
    expiresIn: string;
  };
}

// Thông tin người dùng lưu trong Redux store
export interface User {
  id: string | number;
  email: string;
  fullName?: string;
  role?: string;
  dob?: Date | string;
  gender?: boolean;
  phone?: string;
  address?: string;
}

// Trạng thái xác thực trong authSlice
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}
