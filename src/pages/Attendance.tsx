import { useEffect } from 'react';
import { PanelHead } from '../components/PanelHead';
import { AttendanceTable } from '../components/AttendanceTable';
import { getEmployees } from '../services/employees';
import { getAttendanceList } from '../services/attendance';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface AttendanceProps {
  state: AppState;
}

export function Attendance({ state }: AttendanceProps) {
  const { records, employees, updateEmployee, updateRecords } = useAppStore();

  useEffect(() => {
    if (employees.length === 0) {
      getEmployees().then((data) => {
        if (data?.length) updateEmployee(data as any);
      }).catch(console.error);
    }
    // Attendance records fetch — keyed by date, fired once when empty
    const hasRecords = Object.keys(records).length > 0;
    if (!hasRecords) {
      getAttendanceList().then((data) => {
        if (data?.records && typeof data.records === 'object') {
          const mapped: Record<string, any> = {};
          (data.records as any[]).forEach((r: any) => {
            mapped[r.date] = r;
          });
          updateRecords((prev) => ({ ...prev, ...mapped }));
        }
      }).catch(console.error);
    }
  }, []);

  return (
    <div className="panel">
      <PanelHead title="Attendance records" sub="Employee check-in and check-out activity" />
      <AttendanceTable records={records} employees={employees} />
    </div>
  );
}
