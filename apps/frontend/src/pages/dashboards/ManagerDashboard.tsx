import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { FolderKanban, CheckSquare, Users, Clock } from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Team Manager Operations Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Project milestone tracking, team task progress, attendance verification, and approvals.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Team Department Staff" value="12 Direct Reports" trend="100% Active" isPositive={true} icon={<Users size={20} />} />
        <StatCard title="Active Projects" value="3 Projects" trend="On Schedule" isPositive={true} icon={<FolderKanban size={20} />} />
        <StatCard title="Open Tasks in Kanban" value="18 Tasks" trend="4 In Review" isPositive={true} icon={<CheckSquare size={20} />} />
        <StatCard title="Average Logged Hours" value="41.2 hrs/wk" trend="+2.4% vs target" isPositive={true} icon={<Clock size={20} />} />
      </div>
    </div>
  );
};
