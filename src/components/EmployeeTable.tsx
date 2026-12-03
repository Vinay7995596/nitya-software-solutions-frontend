import type { Employee } from '../types';
import { AvatarLetter } from './AvatarLetter';
import { Status } from './Status';
import { Trash2 } from 'lucide-react';

interface EmployeeTableProps {
  rows: Employee[];
  onDelete?: (id: string) => void;
}

export function EmployeeTable({ rows, onDelete }: EmployeeTableProps) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>EMPLOYEE</th>
            <th>DEPARTMENT</th>
            <th>DESIGNATION</th>
            <th>STATUS</th>
            {onDelete && <th />}
          </tr>
        </thead>
        <tbody>
          {rows.map(e => (
            <tr key={e.id}>
              <td>
                <div className="person">
                  <AvatarLetter name={e.name} />
                  <span>
                    <b>{e.name}</b>
                    <small>{e.email}</small>
                  </span>
                </div>
              </td>
              <td>{e.department}</td>
              <td>{e.designation}</td>
              <td><Status value={e.status} /></td>
              {onDelete && (
                <td>
                  <button className="delete" onClick={() => onDelete(e.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="empty">No employees found.</p>}
    </div>
  );
}
