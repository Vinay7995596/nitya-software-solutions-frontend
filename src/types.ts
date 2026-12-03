import type { Profile } from "./services/profile";

export type Role = 'Admin' | 'Employee';

export type Employee = {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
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
  user: any;
  employees: Employee[];
  leaves: Leave[];
  records: Record<string, AttendanceRecord>;
  profileLoading?: boolean;
  profileData?: any;
  profileError?: string | null;
  setProfileError?: (msg: string | null) => void;
  setProfileData?: (data: any) => void;
  setProfileLoading?: (v: boolean) => void;
};
