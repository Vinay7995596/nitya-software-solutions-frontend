import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div className="toast">
      <CheckCircle2 size={17} />
      {message}
      <button onClick={onClose}><X size={15} /></button>
    </div>
  );
}
