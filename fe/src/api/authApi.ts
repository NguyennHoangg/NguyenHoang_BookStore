import axiosClient from './axiosClient';
import type { AuthResponse, LoginPayload, RegisterPayload } from '../interfaces/auth.interface';

const authApi = {
  login(payload: LoginPayload): Promise<AuthResponse> {
    const url = '/auth/login';
    // Ép kiểu (cast) về Promise<AuthResponse> do interceptor đã trả về response.data
    return axiosClient.post(url, payload) as Promise<AuthResponse>;
  },

  register(payload: RegisterPayload): Promise<AuthResponse> {
    const url = '/auth/register';
    return axiosClient.post(url, payload) as Promise<AuthResponse>;
  },

  refreshToken() {
    const url = '/auth/refresh';
    return axiosClient.post(url);
  }
};

export default authApi;
