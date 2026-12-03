import { PanelHead } from '../components/PanelHead';
import { LeaveList } from '../components/LeaveList';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface MyLeavesProps {
  state: AppState;
  onRequestLeave: () => void;
}
export function MyLeaves({ state, onRequestLeave }: MyLeavesProps) {
  const { leaves, user } = useAppStore();

  const myLeaves = leaves.filter(l => l.employee === user?.name);

  return (
    <div className="panel">
      <PanelHead title="My leave applications" sub="Track the status of your applications" action={onRequestLeave} />
      <LeaveList leaves={myLeaves} />
    </div>
  );
}
