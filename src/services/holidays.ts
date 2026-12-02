// Holidays service — endpoints pulled from config.

import { API_CONFIG } from './config';
import { get, post } from './api';

export interface Holiday {
  id: number;
  date: string;
  name: string;
  day: string;
}

export interface CreateHolidayRequest {
  date: string;
  name: string;
}

export async function getHolidays(): Promise<Holiday[]> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.holidays.list;
  const data = await get(path);

  // Normalize: backend may return array or { holidays, total } etc.
  if (Array.isArray(data)) return data;
  if (data?.holidays && Array.isArray(data.holidays)) return data.holidays;
  return [];
}

export async function createHoliday(body: CreateHolidayRequest): Promise<Holiday> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.holidays.create;
  return post(path, body);
}
