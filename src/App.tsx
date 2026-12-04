import { useEffect, useState } from 'react';
import {
  LayoutDashboard, Users, Clock3, CalendarDays, ClipboardList,
  LogOut, Menu, X, Plus, Search, Check, Trash2, Bell, UserRound,
  ShieldCheck, ArrowUpRight, Timer, CheckCircle2
} from 'lucide-react';
import { useAppStore } from './hooks/useAppStore';
import { adminUser, today, now } from './constants';

import { API_CONFIG } from './services/config';
import { createEmployee } from './services/employees';
import { checkIn as apiCheckIn, checkOut as apiCheckOut } from './services/attendance';
import { createHoliday, getHolidays } from './services/holidays';
import { createLeave, updateLeave, getLeaves } from './services/leaves';
import { loadProfile } from './services/profile';
import type { Role, Employee, Leave } from './types';
import { Icons, Login, EmployeeModal, LeaveModal, Toast } from './components';
import { Dashboard, Employees, Attendance, MyAttendance, Holidays, LeaveRequests, MyLeaves, MyProfile } from './pages';

type NavItem = [string, typeof LayoutDashboard];

function getNav(user: any): NavItem[] {
  if (user?.role === 'Admin') {
    return [
      ['Dashboard', LayoutDashboard],
      ['Employees', Users],
      ['Attendance', Clock3],
      ['Leave Requests', ClipboardList],
      ['Holidays', CalendarDays],
      ['My Profile', UserRound],
    ] as NavItem[];
  }
  return [
    ['Dashboard', LayoutDashboard],
    ['MyAttendance', Clock3],
    ['MyLeaves', ClipboardList],
    ['Holidays', CalendarDays],
    ['MyProfile', UserRound],
  ] as NavItem[];
}

export default function App() {
  const initial = { user: null, employees: [], leaves: [], records: {} };

  const {
    user,
    employees,
    leaves,
    records,
    setUser,
    updateEmployee,
    updateLeaves,
    updateRecords,
    setProfileLoading,
    setProfileData,
    setProfileError,
  } = useAppStore(initial);
  const [page, setPage] = useState('Dashboard');
  const [mobile, setMobile] = useState(false);
  const [toast, setToast] = useState('');
  const [modal, setModal] = useState<'employee' | 'leave' | ''>('');
  const [fetchMyLeaves, setFetchMyLeaves] = useState(false);

  // Toast auto-dismiss
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Fetch leaves only when user navigates to MyLeaves
  useEffect(() => {
    if (fetchMyLeaves && user) {
      getLeaves().then((data) => {
        if (data?.length) updateLeaves((prev) => [...(data ?? prev)]);
      }).catch(console.error);
      setFetchMyLeaves(false);
    }
  }, [fetchMyLeaves, user]);

  // Persist nothing extra — useAppStore handles localStorage already

  const notify = (msg: string) => setToast(msg);

  const login = (role: Role, apiUser: {
    id: string;
    name: string;
    email: string;
    role: Role;
    department: string;
    designation?: string;
  }) => {
    setUser(
      role === 'Admin'
        ? {
            ...adminUser,
            ...apiUser,
            role: 'Admin',
          }
        : {
            name: apiUser.name,
            email: apiUser.email,
            role: 'Employee',
            id: apiUser.id,
            department: apiUser.department,
            designation: apiUser.designation ?? '',
          }
    );

    setPage('Dashboard');
  };

  const checkIn = async () => {
    const key = user?.id ? `${user.id}-${today()}` : '';
    const record = records[key];
    if (record?.in) return notify('You have already checked in.');

    try {
      await apiCheckIn();
      updateRecords((prev) => ({
        ...prev,
        [key]: { date: today(), in: now(), out: '', hours: 'In progress' },
      }));
      notify('Check-in recorded!');
    } catch (err: any) {
      notify(err?.message || 'Check-in failed.');
    }
  };

  const checkOut = async () => {
    const key = user?.id ? `${user.id}-${today()}` : '';
    const record = records[key];
    if (!record?.in) return notify('Please check in first.');
    if (record.out) return notify('Already checked out.');

    try {
      await apiCheckOut();
      const [h1, m1] = record.in.split(':').map(Number);
      const [h2, m2] = now().split(':').map(Number);
      const mins = Math.max(0, h2 * 60 + m2 - (h1 * 60 + m1));
      updateRecords((prev) => ({
        ...prev,
        [key]: {
          ...record,
          out: now(),
          hours: `${Math.floor(mins / 60)}h ${mins % 60}m`,
        },
      }));
      notify('Check-out recorded!');
    } catch (err: any) {
      notify(err?.message || 'Check-out failed.');
    }
  };

  const addEmployee = async (e: any) => {
    try {
      const created = await createEmployee(e);
      updateEmployee((prev) => [created, ...prev]);
      setModal('');
      notify('Employee added.');
    } catch (err: any) {
      notify(err?.message || 'Could not add employee.');
    }
  };

  const addLeave = async (l: any) => {
    try {
      const created = await createLeave({
        type: l.type,
        from: l.from,
        to: l.to,
        reason: l.reason,
      });
      updateLeaves((prev) => [created, ...prev]);
      setModal('');
      notify('Leave request submitted.');
    } catch (err: any) {
      notify(err?.message || 'Could not submit leave request.');
    }
  };

  const setLeave = async (id: number, status: string) => {
    try {
      const updated = await updateLeave(id, { status });
      updateLeaves((prev) => prev.map((l) => (l.id === id ? updated : l)));
      notify(`Request ${status.toLowerCase()}.`);
    } catch (err: any) {
      notify(err?.message || 'Could not update leave request.');
    }
  };

  const deleteEmployee = (id: string) => {
    updateEmployee((prev) => prev.filter((e) => e.id !== id));
    notify('Employee deleted.');
  };

  if (!user) return <Login onLogin={login} />;

  const nav = getNav(user);
  const pending = leaves.filter((l: Leave) => l.status === 'Pending').length;
  const present = Object.keys(records).filter(k => k.endsWith(today())).length;

  // Page render dispatch
  const renderPage = () => {
    switch (page) {
      case 'Dashboard':
        return (
          <Dashboard
            state={{ user, employees, leaves, records }}
            admin={user.role === 'Admin'}
            onNavigate={setPage}
            onOpenLeaveModal={() => setModal('leave')}
          />
        );
      case 'Employees':
        return <Employees state={{ user, employees, leaves, records }} onAddEmployee={() => setModal('employee')} onDeleteEmployee={deleteEmployee} />;
      case 'Attendance':
        return <Attendance state={{ user, employees, leaves, records }} />;
      case 'MyAttendance':
        return <MyAttendance state={{ user, employees, leaves, records }} checkIn={checkIn} checkOut={checkOut} />;
      case 'Holidays':
        return <Holidays user={user} />;
      case 'LeaveRequests':
        return <LeaveRequests state={{ user, employees, leaves, records }} onSetLeave={setLeave} />;
      case 'MyLeaves':
        return <MyLeaves state={{ user, employees, leaves, records }} onRequestLeave={() => setModal('leave')} />;
      case 'MyProfile':
        return (
          <MyProfile
            state={{ user, employees, leaves, records }}
          />
        );
      default:
        return null;
    }
  };



  return (
    <div className="shell">
      {/* Sidebar */}
      <aside className={`sidebar ${mobile ? 'show' : ''}`}>
        <div className="brand">
          <div className="logo-wrap">
            <b className="logo">S</b>
            <span>
              <strong>STACKLY</strong>
              <small>PEOPLE & CULTURE</small>
            </span>
          </div>
          <button className="close mobile-only" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav>
          {nav.map(([label, Icon]) => (
            <button
              key={label}
              className={page === label ? 'nav active' : 'nav'}
              onClick={() => {
                setPage(label);
                setMobile(false);
                if (label === 'My Profile' && user?.role === 'Employee') {
                  loadProfile({ setProfileLoading, setProfileData, setProfileError });
                }
                if (label === 'My Leaves') {
                  setFetchMyLeaves(true);
                }
              }}
            >
              <Icon size={18} />
              {label}
              {label === 'Leave Requests' && pending > 0 ? <i>{pending}</i> : null}
            </button>
          ))}
        </nav>

        <div className="side-bottom">
          <div className="help">
            <b>Need a hand?</b>
            <p>Visit the help centre for support.</p>
          </div>
          <div className="user-mini">
            <div className="avatar">
              {user.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <span>
              <b>{user.name}</b>
              <small>{user.role}</small>
            </span>
            <button onClick={() => setUser(null)} title="Logout">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}

      {/* Main area */}
      <main className="main-area">
        <header>
          <div className="head-left">
            <button className="hamb" onClick={() => setMobile(true)}>
              <Menu />
            </button>
            <span>
              Workspace <i>/</i> <b>{page}</b>
            </span>
          </div>
          <div className="head-right">
            <span className="date">
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
              })}
            </span>
            <Bell size={18} />
            <div className="avatar dark">
              {user.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
          </div>
        </header>

        <section className="content">
          <div className="page-title">
            <div>
              <small>
                {user.role === 'Admin' ? 'ADMINISTRATION' : 'EMPLOYEE SELF SERVICE'}
              </small>
              <h1>
                {page === 'Dashboard'
                  ? `Good day, ${user.name.split(' ')[0]}`
                  : page === 'MyLeaves'
                    ? 'My Leaves'
                    : page === 'MyAttendance'
                      ? 'My Attendance'
                      : page === 'MyProfile'
                        ? 'My Profile'
                        : page}
              </h1>
              <p>
                {page === 'Dashboard'
                  ? "Here's what's happening with your workspace today."
                  : `Manage and review your ${page.toLowerCase().replace(' ', '')} information.`}
              </p>
            </div>
            {user.role === 'Admin' && page === 'Employees' && (
              <button className="primary" onClick={() => setModal('employee')}>
                <Plus size={16} /> Add employee
              </button>
            )}
            {user.role === 'Employee' && page === 'MyLeaves' && (
              <button className="primary" onClick={() => setModal('leave')}>
                <Plus size={16} /> Request leave
              </button>
            )}
          </div>

          {renderPage()}
        </section>

        <footer>
          © 2026 STACKLY HRMS <span>Made for better workdays · v1.0</span>
        </footer>
      </main>

      {/* Modals */}
      {modal === 'employee' && (
        <EmployeeModal close={() => setModal('')} save={addEmployee} />
      )}
      {modal === 'leave' && (
        <LeaveModal close={() => setModal('')} save={addLeave} />
      )}

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  );
}
