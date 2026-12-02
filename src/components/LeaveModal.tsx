import { useState } from 'react';
import { Modal, Field, ModalActions } from './Modal';
import { leaveTypes, today } from '../constants';

interface LeaveModalProps {
  close: () => void;
  save: (data: any) => void;
}

export function LeaveModal({ close, save }: LeaveModalProps) {
  const [form, setForm] = useState({ type: 'Casual Leave', from: '', to: '', reason: '' });

  return (
    <Modal title="Request time off" close={close}>
      <form onSubmit={e => {
        e.preventDefault();
        if (form.to < form.from) return;
        const days = Math.max(
          1,
          Math.round((new Date(form.to).getTime() - new Date(form.from).getTime()) / 86400000) + 1
        );
        save({ ...form, days });
      }}>
        <Field label="Leave type">
          <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
            {leaveTypes.map(t => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <div className="two">
          <Field label="From">
            <input type="date" required min={today()} value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))} />
          </Field>
          <Field label="To">
            <input type="date" required min={form.from || today()} value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))} />
          </Field>
        </div>
        <Field label="Reason">
          <textarea required rows={3} value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} />
        </Field>
        <ModalActions close={close} submit="Submit request" />
      </form>
    </Modal>
  );
}
