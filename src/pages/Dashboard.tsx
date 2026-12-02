import { useEffect } from 'react';
import { Users, CheckCircle2, CalendarDays, ClipboardList, Timer, Clock3, ArrowUpRight, LogOut } from 'lucide-react';
import { Check } from 'lucide-react';
import { Stat, Icons } from '../components/Stat';
import { PanelHead } from '../components/PanelHead';
import { EmployeeTable } from '../components/EmployeeTable';
import { getEmployees } from '../services/employees';
import { getLeaves } from '../services/leaves';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface DashboardProps {
  state: AppState;
  admin: boolean;
  onNavigate: (page: string) => void;
  onOpenLeaveModal: () => void;
}

export function Dashboard({ state, admin, onNavigate, onOpenLeaveModal }: DashboardProps) {
  const { user, employees, leaves, records, updateEmployee, updateLeaves } = useAppStore(state);

  useEffect(() => {
    if (employees.length === 0) {
      getEmployees().then((data) => {
        if (data?.length) updateEmployee((prev) => [...(data ?? prev)]);
      }).catch(console.error);
    }
    if (leaves.length === 0) {
      getLeaves().then((data) => {
        if (data?.length) updateLeaves((prev) => [...(data ?? prev)]);
      }).catch(console.error);
    }
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const present = Object.keys(records).filter(k => k.endsWith(today)).length;
  const pending = leaves.filter(l => l.status === 'Pending').length;
  const key = user?.id ? `${user.id}-${today}` : '';
  const record = records[key];
  const myLeaves = leaves.filter(l => l.employee === user?.name);

  const stats = admin
    ? [
        { label: 'Total employees', value: employees.length, note: 'Across all departments', icon: <Icons.Users />, color: 'purple' },
        { label: 'Present today', value: present, note: 'Attendance records today', icon: <Icons.CheckCircle2 />, color: 'green' },
        { label: 'On leave', value: employees.filter(e => e.status === 'On Leave').length, note: 'Currently away', icon: <Icons.CalendarDays />, color: 'orange' },
        { label: 'Pending requests', value: pending, note: 'Waiting for review', icon: <Icons.ClipboardList />, color: 'blue' },
      ]
    : [
        { label: "Today's working hours", value: record?.hours || '—', note: record?.in ? `Started at ${record.in}` : 'Not checked in yet', icon: <Icons.Timer />, color: 'purple' },
        { label: 'Leave balance', value: '12 days', note: 'Available annual leave', icon: <Icons.CalendarDays />, color: 'green' },
        { label: 'Leave requests', value: myLeaves.length, note: 'Total applications', icon: <Icons.ClipboardList />, color: 'orange' },
        { label: "Today's attendance", value: record ? 'Present' : 'Not marked', note: 'Attendance status', icon: <Icons.Clock3 />, color: 'blue' },
      ];

  return (
    <>
      <div className="stats">
        {stats.map(s => <Stat key={s.label} {...s} />)}
      </div>

      <div className="columns">
        {admin ? (
          <>
            <div className="panel">
              <PanelHead title="Employee directory" sub="Recently added team members" action={() => onNavigate('Employees')} />
              <EmployeeTable rows={employees.slice(0, 4)} />
            </div>
            <div className="panel">
              <PanelHead title="Recent leave requests" sub="Latest employee applications" action={() => onNavigate('LeaveRequests')} />
              {leaves.slice(0, 4).map(l => (
                <div className="request-row" key={l.id}>
                  <div className="avatar">{l.employee.split(' ').map(n => n[0]).join('')}</div>
                  <span>
                    <b>{l.employee}</b>
                    <small>{l.type} · {l.from}</small>
                  </span>
                  <b className={`status ${l.status.toLowerCase().replace(' ', '-')}`}>{l.status}</b>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="welcome">
              <small>YOUR WORKDAY, AT A GLANCE</small>
              <h2>Make today a <em>good one.</em></h2>
              <p>Your personal workspace. Have a productive day!</p>
            </div>
            <div className="panel">
              <PanelHead title="Attendance tracker" sub={new Date().toDateString()} />
              <div className="time-row">
                <div><small>CHECK IN</small><b>{record?.in || '--:--'}</b></div>
                <div><small>CHECK OUT</small><b>{record?.out || '--:--'}</b></div>
              </div>
              <div className="actions">
                <button className="primary" disabled={!!record?.in} onClick={() => {}}>
                  <Check size={16} /> Check in
                </button>
                <button className="secondary" disabled={!record?.in || !!record?.out} onClick={() => {}}>
                  <LogOut size={16} /> Check out
                </button>
              </div>
              <p className="hint">
                {record?.out
                  ? `You worked ${record.hours} today.`
                  : record?.in
                    ? 'Your work session is in progress.'
                    : 'Remember to check in when you start work.'}
              </p>
            </div>
            <div className="panel">
              <PanelHead title="Quick actions" sub="Common tasks, one click away" />
              <button className="quick" onClick={onOpenLeaveModal}>
                <CalendarDays />
                <span><b>Request time off</b><small>Apply for a leave</small></span>
                <ArrowUpRight />
              </button>
              <button className="quick" onClick={() => onNavigate('MyAttendance')}>
                <Clock3 />
                <span><b>View attendance</b><small>Check your work history</small></span>
                <ArrowUpRight />
              </button>
              <button className="quick" onClick={() => onNavigate('Holidays')}>
                <CalendarDays />
                <span><b>Holiday calendar</b><small>Upcoming holidays</small></span>
                <ArrowUpRight />
              </button>
              <button className="quick" onClick={() => onNavigate('MyProfile')}>
                <Users />
                <span><b>My profile</b><small>View your details</small></span>
                <ArrowUpRight />
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
