// Auth service — endpoints pulled from config, not hardcoded.

import { API_CONFIG } from './config';
import { apiCall, post, get } from './api';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  title: string;
}

export interface LoginResponse {
  user: AuthUser;
  token: string;
  message?: string;
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.auth.login;
  const res = await post(path, data);
  // Backend may return { user, token } or embed them differently.
  if (res?.user && res?.token) return res as LoginResponse;
  if (res?.user) return { user: res.user as AuthUser, token: '' };
  return res as LoginResponse;
}

export async function getMe(): Promise<AuthUser> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.auth.me;
  return get(path);
}

export function setToken(token: string): void {
  localStorage.setItem('token', token);
}

export function getToken(): string | null {
  return localStorage.getItem('token');
}

export function clearToken(): void {
  localStorage.removeItem('token');
}

export function isLoggedIn(): boolean {
  return !!getToken();
}
