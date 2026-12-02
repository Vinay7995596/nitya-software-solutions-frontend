// Attendance service — endpoints pulled from config.

import { API_CONFIG } from './config';
import { post, get } from './api';
import type { AttendanceRecord } from '../types';

export interface CheckInOutRequest {
  date?: string;
}

export interface AttendanceListParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
}

export async function checkIn(data?: CheckInOutRequest): Promise<any> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.attendance.checkIn;
  return post(path, data);
}

export async function checkOut(data?: CheckInOutRequest): Promise<any> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.attendance.checkOut;
  return post(path, data);
}

export async function getMyAttendance(): Promise<AttendanceRecord[]> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.attendance.me;
  return get(path);
}

export async function getAttendanceList(params?: AttendanceListParams): Promise<any> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.attendance.list;
  return get(path, params as any);
}
