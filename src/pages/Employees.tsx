import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PanelHead } from '../components/PanelHead';
import { EmployeeTable } from '../components/EmployeeTable';
import { getEmployees } from '../services/employees';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';
import type { Employee } from '../types';

interface EmployeesProps {
  state: AppState;
  onAddEmployee: () => void;
  onDeleteEmployee: (id: string) => void;
}

export function Employees({ state, onAddEmployee, onDeleteEmployee }: EmployeesProps) {
  const [query, setQuery] = useState('');
  const { employees, updateEmployee } = useAppStore();

  // Fetch from API when navigating to this page
  useEffect(() => {
    getEmployees().then((data) => {
      if (data?.length) updateEmployee(data as any);
    }).catch(console.error);
  }, []);

  const filtered = employees.filter(
    e => (e.name + e.email + e.department).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="panel">
      <div className="toolbar">
        <div className="search">
          <Search size={17} />
          <input
            placeholder="Search employees..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <button className="primary" onClick={onAddEmployee}>
          <Search size={16} /> Add employee
        </button>
      </div>
      <EmployeeTable rows={filtered} onDelete={onDeleteEmployee} />
    </div>
  );
}
