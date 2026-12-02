import { useState } from 'react';
import { Modal, Field, ModalActions } from './Modal';

interface HolidayModalProps {
  close: () => void;
  save: (data: { date: string; name: string }) => void;
}

export function HolidayModal({ close, save }: HolidayModalProps) {
  const [form, setForm] = useState({ date: '', name: '' });

  return (
    <Modal title="Add company holiday" close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save({ date: form.date, name: form.name });
        }}
      >
        <Field label="Holiday name">
          <input
            type="text"
            required
            placeholder="e.g. Diwali"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </Field>
        <Field label="Date">
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
        </Field>
        <ModalActions close={close} submit="Add holiday" />
      </form>
    </Modal>
  );
}
