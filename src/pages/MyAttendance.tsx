import { useEffect } from 'react';
import { Check, LogOut } from 'lucide-react';
import { PanelHead } from '../components/PanelHead';
import { AttendanceTable } from '../components/AttendanceTable';
import { getMyAttendance } from '../services/attendance';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface MyAttendanceProps {
  state: AppState;
  checkIn: () => void;
  checkOut: () => void;
}

export function MyAttendance({ state, checkIn, checkOut }: MyAttendanceProps) {
  const { records, employees, user, updateRecords } = useAppStore();

  useEffect(() => {
    const hasRecords = Object.keys(records).length > 0;
    if (!hasRecords) {
      getMyAttendance().then((data) => {
        if (Array.isArray(data)) {
          const mapped: Record<string, any> = {};
          data.forEach((r: any) => {
            mapped[r.date] = r;
          });
          updateRecords((prev) => ({ ...prev, ...mapped }));
        }
      }).catch(console.error);
    }
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const key = user?.id ? `${user.id}-${today}` : '';
  const record = records[key];

  return (
    <div className="panel">
      <PanelHead title="My attendance history" sub="Your recorded workdays" />
      <div className="actions left">
        <button className="primary" disabled={!!record?.in} onClick={checkIn}>
          <Check size={16} /> Check in
        </button>
        <button className="secondary" disabled={!record?.in || !!record?.out} onClick={checkOut}>
          Check out
        </button>
      </div>
      <AttendanceTable records={records} employees={employees} only={user?.id} />
    </div>
  );
}
