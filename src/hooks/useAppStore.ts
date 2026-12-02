import { useState, useEffect, useCallback } from 'react';
import type { AppState, Employee, Leave, AttendanceRecord } from '../types';
import { get } from '../constants';

const KEYS = {
  user: 'stk_user',
  employees: 'stk_employees',
  leaves: 'stk_leaves',
  records: 'stk_attendance',
} as const;

export function useAppStore(initial?: AppState) {
  const [user, setUser] = useState<any>(() => get(KEYS.user, null));
  const [employees, setEmployees] = useState<Employee[]>(() => get(KEYS.employees, initial?.employees ?? []));
  const [leaves, setLeaves] = useState<Leave[]>(() => get(KEYS.leaves, initial?.leaves ?? []));
  const [records, setRecords] = useState<Record<string, AttendanceRecord>>(() => get(KEYS.records, initial?.records ?? {}));
  

  useEffect(() => { localStorage.setItem(KEYS.employees, JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem(KEYS.leaves, JSON.stringify(leaves)); }, [leaves]);
  useEffect(() => { localStorage.setItem(KEYS.records, JSON.stringify(records)); }, [records]);
  useEffect(() => {
    if (user) localStorage.setItem(KEYS.user, JSON.stringify(user));
    else localStorage.removeItem(KEYS.user);
  }, [user]);

  const updateEmployee = useCallback((next: Employee[] | ((prev: Employee[]) => Employee[])) => setEmployees(next), []);
  const updateLeaves = useCallback((next: Leave[] | ((prev: Leave[]) => Leave[])) => setLeaves(next), []);
  const updateRecords = useCallback((next: Record<string, AttendanceRecord> | ((prev: Record<string, AttendanceRecord>) => Record<string, AttendanceRecord>)) => setRecords(next), []);

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileData, setProfileData] = useState<any>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  return {
    user,
    employees,
    leaves,
    records,
    setUser,
    updateEmployee,
    updateLeaves,
    updateRecords,
    profileLoading,
    setProfileLoading,
    profileData,
    setProfileData,
    profileError,
    setProfileError,
  };
}
