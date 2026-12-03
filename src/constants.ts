import type { Employee, Leave, Role } from './types';

export const seedEmployees: Employee[] = [
  { id: 'STK001', name: 'Aarav Sharma', email: 'aarav@stackly.com', department: 'Engineering', designation: 'Frontend Developer', status: 'Active' },
  { id: 'STK002', name: 'Priya Reddy', email: 'priya@stackly.com', department: 'Human Resources', designation: 'HR Executive', status: 'Active' },
  { id: 'STK003', name: 'Rahul Kumar', email: 'rahul@stackly.com', department: 'Engineering', designation: 'Backend Developer', status: 'Active' },
  { id: 'STK004', name: 'Sneha Patel', email: 'sneha@stackly.com', department: 'Design', designation: 'UI/UX Designer', status: 'On Leave' },
  { id: 'STK005', name: 'Vikram Singh', email: 'vikram@stackly.com', department: 'Finance', designation: 'Accountant', status: 'Active' },
];

export const holidays = [
  ['25 Dec 2026', 'Christmas Day', 'Friday'],
  ['01 Jan 2027', 'New Year', 'Friday'],
  ['14 Jan 2027', 'Makar Sankranti', 'Thursday'],
  ['26 Jan 2027', 'Republic Day', 'Tuesday'],
];

export const initialLeaves: Leave[] = [
  { id: 1, employee: 'Aarav Sharma', type: 'Casual Leave', from: '2026-12-05', to: '2026-12-06', reason: 'Personal work', status: 'Pending' },
  { id: 2, employee: 'Sneha Patel', type: 'Sick Leave', from: '2026-12-03', to: '2026-12-03', reason: 'Not feeling well', status: 'Approved' },
];

export const departments = ['Engineering', 'Human Resources', 'Design', 'Finance', 'Marketing', 'Operations'];

export const leaveTypes = ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Unpaid Leave'];

export const today = () => new Date().toISOString().slice(0, 10);

export const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export function get<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

export const adminUser = {
  name: 'Priya Reddy',
  email: 'admin@stackly.com',
  role: 'Admin' as Role,
  id: 'HR001',
  department: 'Human Resources',
  designation: 'HR Administrator',
};
