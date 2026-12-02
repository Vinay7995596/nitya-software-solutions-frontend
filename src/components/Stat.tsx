import { CheckCircle2, Users, CalendarDays, ClipboardList, Clock3, Timer } from 'lucide-react';

type StatIconProps = { icon: React.ReactNode; color: string };

function StatIcon({ icon, color }: StatIconProps) {
  const className = `i-${color}`;
  return <i className={className}>{icon}</i>;
}

export function Stat({ label, value, note, icon, color }: {
  label: string;
  value: any;
  note: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="stat">
      <div className="stat-head">
        <span>{label}</span>
        <StatIcon icon={icon} color={color} />
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

// Convenience icon presets so callers don't import lucide directly
export const Icons = {
  Users,
  CheckCircle2,
  CalendarDays,
  ClipboardList,
  Clock3,
  Timer,
};
