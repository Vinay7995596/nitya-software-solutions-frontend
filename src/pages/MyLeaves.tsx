import { useEffect } from 'react';
import { PanelHead } from '../components/PanelHead';
import { LeaveList } from '../components/LeaveList';
import { getLeaves } from '../services/leaves';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface MyLeavesProps {
  state: AppState;
  onRequestLeave: () => void;
}

export function MyLeaves({ state, onRequestLeave }: MyLeavesProps) {
  const { leaves, user, updateLeaves } = useAppStore();

  useEffect(() => {
    if (leaves.length === 0) {
      getLeaves().then((data) => {
        if (data?.length) updateLeaves(data as any);
      }).catch(console.error);
    }
  }, []);
  const myLeaves = leaves.filter(l => l.employee === user?.name);

  return (
    <div className="panel">
      <PanelHead title="My leave applications" sub="Track the status of your applications" action={onRequestLeave} />
      <LeaveList leaves={myLeaves} />
    </div>
  );
}
