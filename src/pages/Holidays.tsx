import { useState, useEffect } from 'react';
import { PanelHead } from '../components/PanelHead';
import { HolidayModal } from '../components/HolidayModal';
import { getHolidays, createHoliday } from '../services/holidays';
import { useAppStore } from '../hooks/useAppStore';

interface Holiday {
  id: number;
  date: string;
  name: string;
  day: string;
}

interface HolidaysProps {
  user: any;
}

export function Holidays({ user }: HolidaysProps) {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const isAdmin = user?.role === 'Admin';

  useEffect(() => {
    getHolidays()
      .then(setHolidays)
      .finally(() => setLoading(false));
  }, []);



  const addHoliday = async (data: { date: string; name: string }) => {
    try {
      const created = await createHoliday(data);
      setHolidays((prev) => [created, ...prev]);
      setModal(false);
    } catch (err: any) {
      alert(err?.message || 'Could not add holiday.');
    }
  };

  if (loading) {
    return (
      <div className="panel">
        <PanelHead title="Upcoming holidays" sub="Company holiday calendar · 2026–2027" />
        <div className="holiday"><em>Loading holidays…</em></div>
      </div>
    );
  }

  return (
    <div className="panel">
      <PanelHead
        title="Upcoming holidays"
        sub="Company holiday calendar · 2026–2027"
        action={isAdmin ? () => setModal(true) : undefined}
      />
      {holidays.length === 0 ? (
        <div className="holiday"><em>No holidays found.</em></div>
      ) : (
        holidays.map((h) => {
          const parts = h.date.split(' ');
          const dayNum = parts[0];
          const month = parts.slice(1).join(' ');
          return (
            <div className="holiday" key={h.id}>
              <div className="holiday-date">
                {dayNum}
                <small>{month}</small>
              </div>
              <span>
                <b>{h.name}</b>
                <small>{h.day} · {h.date}</small>
              </span>
              <em>Company holiday</em>
            </div>
          );
        })
      )}
      {modal && <HolidayModal close={() => setModal(false)} save={addHoliday} />}
    </div>
  );
}
