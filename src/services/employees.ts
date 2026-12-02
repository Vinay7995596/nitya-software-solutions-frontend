// Employees service — endpoints pulled from config.

import { API_CONFIG } from './config';
import { get, post } from './api';
import type { Employee } from '../types';

export async function getEmployees(): Promise<Employee[]> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.employees.list;
  return get(path);
}

export async function createEmployee(body: Omit<Employee, 'id'>): Promise<Employee> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.employees.create;
  return post(path, body);
}
