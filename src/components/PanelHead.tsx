import { ArrowUpRight } from 'lucide-react';

interface PanelHeadProps {
  title: string;
  sub: string;
  action?: () => void;
}

export function PanelHead({ title, sub, action }: PanelHeadProps) {
  return (
    <div className="panel-head">
      <div>
        <h3>{title}</h3>
        <p>{sub}</p>
      </div>
      {action && (
        <button className="text-link" onClick={action}>
          View all <ArrowUpRight size={14} />
        </button>
      )}
    </div>
  );
}
