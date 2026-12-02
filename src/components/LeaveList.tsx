import type { Leave } from '../types';
import { AvatarLetter } from './AvatarLetter';
import { Status } from './Status';

interface LeaveListProps {
  leaves: Leave[];
  admin?: boolean;
  onChange?: (id: number, status: string) => void;
}

export function LeaveList({ leaves, admin, onChange }: LeaveListProps) {
  if (!leaves.length) {
    return <p className="empty">No leave requests yet.</p>;
  }

  return (
    <div>
      {leaves.map(l => (
        <div className="leave-row" key={l.id}>
          <AvatarLetter name={l.employee} />
          <div className="leave-info">
            <b>{l.employee} · {l.type}</b>
            <small>{l.from} to {l.to} · {l.reason}</small>
          </div>
          <Status value={l.status} />
          {admin && l.status === 'Pending' && (
            <div className="decision">
              <button onClick={() => onChange?.(l.id, 'Approved')}>Approve</button>
              <button onClick={() => onChange?.(l.id, 'Rejected')}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
