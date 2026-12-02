import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  close: () => void;
  children: React.ReactNode;
}

export function Modal({ title, close, children }: ModalProps) {
  return (
    <div className="overlay" onMouseDown={e => {
      if (e.target === e.currentTarget) close();
    }}>
      <div className="modal">
        <div className="modal-head">
          <h3>{title}</h3>
          <button type="button" onClick={close}><X /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

interface ModalActionsProps {
  close: () => void;
  submit?: string;
}

export function ModalActions({ close, submit = 'Save employee' }: ModalActionsProps) {
  return (
    <div className="modal-actions">
      <button type="button" className="secondary" onClick={close}>Cancel</button>
      <button className="primary">{submit}</button>
    </div>
  );
}
