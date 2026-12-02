import { useState } from 'react';
import { Modal, Field, ModalActions } from './Modal';
import { departments } from '../constants';

interface EmployeeModalProps {
  close: () => void;
  save: (data: any) => void;
}

export function EmployeeModal({ close, save }: EmployeeModalProps) {
  const [form, setForm] = useState({ name: '', email: '', department: 'Engineering', title: '' });

  return (
    <Modal title="Add employee" close={close}>
      <form onSubmit={e => { e.preventDefault(); save(form); }}>
        <Field label="Full name">
          <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </Field>
        <Field label="Work email">
          <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
        </Field>
        <Field label="Department">
          <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
        </Field>
        <Field label="Designation">
          <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        </Field>
        <ModalActions close={close} />
      </form>
    </Modal>
  );
}
