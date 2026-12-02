import type { Profile } from "./services/profile";

export type Role = 'Admin' | 'Employee';

export type Employee = {
  id: string;
  name: string;
  email: string;
  department: string;
  title: string;
  status: string;
};

export type Leave = {
  id: number;
  employee: string;
  type: string;
  from: string;
  to: string;
  reason: string;
  status: string;
  days?: number;
};

export type AttendanceRecord = {
  date: string;
  in: string;
  out: string;
  hours: string;
};

export type AppState = {
  setProfileError(arg0: any): unknown;
  setProfileData(data: Profile): unknown;
  user: any;
  employees: Employee[];
  leaves: Leave[];
  records: Record<string, AttendanceRecord>;
};
