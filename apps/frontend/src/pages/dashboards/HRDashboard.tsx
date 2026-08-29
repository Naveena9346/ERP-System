import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { Users, Clock, CalendarCheck, DollarSign } from 'lucide-react';

export const HRDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Human Resources Management Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Workforce analytics, attendance rates, leave approvals, and payroll executions.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Active Workforce" value="43 Employees" trend="97.6% retention rate" isPositive={true} icon={<Users size={20} />} />
        <StatCard title="Today's Attendance Rate" value="95.3%" trend="41 Present / 2 Late" isPositive={true} icon={<Clock size={20} />} />
        <StatCard title="Pending Leave Requests" value="4 Requests" trend="Action required" isPositive={false} icon={<CalendarCheck size={20} />} />
        <StatCard title="August Payroll Total" value="$192,500" trend="Calculated & Verified" isPositive={true} icon={<DollarSign size={20} />} />
      </div>
    </div>
  );
};
