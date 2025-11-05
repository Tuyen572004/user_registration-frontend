/**
 * Real API Service
 *
 * This connects to the actual backend API.
 * Replace the mockApi calls with these functions.
 */

import { api } from '@/lib/axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name?: string;
}

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', credentials);
  return response.data;
};

export const refreshToken = async (refreshToken: string): Promise<RefreshResponse> => {
  const response = await api.post('/auth/refresh', { refreshToken });
  return response.data;
};

export const getProfile = async (): Promise<UserProfile> => {
  const response = await api.get('/profile');
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};