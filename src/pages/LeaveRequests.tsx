import { useEffect } from 'react';
import { PanelHead } from '../components/PanelHead';
import { LeaveList } from '../components/LeaveList';
import { getLeaves } from '../services/leaves';
import { useAppStore } from '../hooks/useAppStore';
import type { AppState } from '../types';

interface LeaveRequestsProps {
  state: AppState;
  onSetLeave: (id: number, status: string) => void;
}

export function LeaveRequests({ state, onSetLeave }: LeaveRequestsProps) {
  const { leaves, updateLeaves } = useAppStore();

  useEffect(() => {
    if (leaves.length === 0) {
      getLeaves().then((data) => {
        if (data?.length) updateLeaves(data as any);
      }).catch(console.error);
    }
  }, []);

  return (
    <div className="panel">
      <PanelHead title="Leave applications" sub="Review employee time-off requests" />
      <LeaveList leaves={leaves} admin onChange={onSetLeave} />
    </div>
  );
}
