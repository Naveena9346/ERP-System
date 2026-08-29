import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { Clock, Calendar, DollarSign, CheckSquare } from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Employee Self-Service Portal</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>My attendance clock-in/out, leave balance, payslips, and assigned project tasks.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Today's Status" value="Clocked In (08:55 AM)" trend="8.5 hrs logged" isPositive={true} icon={<Clock size={20} />} />
        <StatCard title="Leave Days Remaining" value="14 Days" trend="Annual Balance" isPositive={true} icon={<Calendar size={20} />} />
        <StatCard title="Latest Net Salary" value="$7,850.00" trend="August Payslip Ready" isPositive={true} icon={<DollarSign size={20} />} />
        <StatCard title="Assigned Tasks" value="3 Open Tasks" trend="1 Due Today" isPositive={true} icon={<CheckSquare size={20} />} />
      </div>
    </div>
  );
};
