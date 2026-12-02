import type { Employee } from '../types';
import type { AttendanceRecord } from '../types';

interface AttendanceTableProps {
  records: Record<string, AttendanceRecord>;
  employees: Employee[];
  only?: string;
}

export function AttendanceTable({ records, employees, only }: AttendanceTableProps) {
  const rows = Object.entries(records)
    .map(([key, a]) => {
      const emp = employees.find(e => key.startsWith(e.id + '-'));
      return { key, a, emp };
    })
    .filter(x => x.emp && (!only || x.key.startsWith(only + '-')))
    .sort((a, b) => b.a.date.localeCompare(a.a.date));

  if (!rows.length) {
    return <p className="empty">No attendance records yet. Check in to create a record.</p>;
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>EMPLOYEE</th>
            <th>DATE</th>
            <th>CHECK IN</th>
            <th>CHECK OUT</th>
            <th>WORKING HOURS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, a, emp }) => (
            <tr key={key}>
              <td>{emp!.name}</td>
              <td>{a.date}</td>
              <td>{a.in}</td>
              <td>{a.out || '—'}</td>
              <td><b>{a.hours}</b></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
