// Leaves service — endpoints pulled from config.
// Update endpoint uses a function so the ID can be injected dynamically.

import { API_CONFIG } from './config';
import { post, get, patch } from './api';
import type { Leave } from '../types';

export interface CreateLeaveRequest {
  type: string;
  from: string;
  to: string;
  reason: string;
}

export interface UpdateLeaveRequest {
  status?: string;
  reason?: string;
}

export async function createLeave(body: CreateLeaveRequest): Promise<Leave> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.leaves.create;
  return post(path, body);
}

export async function getLeaves(): Promise<Leave[]> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.leaves.list;
  const data = await get(path);

  if (Array.isArray(data)) return data;
  if (data?.leaves && Array.isArray(data.leaves)) return data.leaves;
  return [];
}

export async function updateLeave(id: number | string, body: UpdateLeaveRequest): Promise<Leave> {
  const endpointFn = API_CONFIG.endpoints.leaves.update;
  const path = API_CONFIG.baseURL + endpointFn(id);
  return patch(path, body);
}
