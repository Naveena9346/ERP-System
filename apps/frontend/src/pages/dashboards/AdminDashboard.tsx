import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { DollarSign, Users, Briefcase, TrendingUp } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Executive Operations Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>High-level business pulse, revenue performance, department metrics, and enterprise alerts.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Total YTD Revenue" value="$1,250,000" trend="+18.2% vs target" isPositive={true} icon={<DollarSign size={20} />} />
        <StatCard title="Total Employees" value="43" trend="+4 new onboarded" isPositive={true} icon={<Users size={20} />} />
        <StatCard title="Active Projects" value="8" trend="100% on schedule" isPositive={true} icon={<Briefcase size={20} />} />
        <StatCard title="Net Profit Margin" value="45.6%" trend="+3.1% quarter-over-quarter" isPositive={true} icon={<TrendingUp size={20} />} />
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Department Headcount & Budget Allocation</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600 }}>Engineering & IT</span>
                <span style={{ color: 'var(--primary)' }}>32 / 50 Staff ($450,000 / $1.2M Spent)</span>
              </div>
              <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '37.5%', height: '100%', background: 'var(--primary)' }}></div>
              </div>
            </div>
            <div style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600 }}>Finance & Accounting</span>
                <span style={{ color: 'var(--success)' }}>8 / 12 Staff ($90,000 / $350K Spent)</span>
              </div>
              <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '25.7%', height: '100%', background: 'var(--success)' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Executive Operational Alerts</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem' }}>
              <span className="badge warning">Action Required</span>
              <span>4 Pending Employee Leave Requests awaiting managerial sign-off.</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem' }}>
              <span className="badge warning">Low Stock</span>
              <span>Product SKU <strong>PROD-002</strong> has fallen below reorder threshold (8 units left).</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
