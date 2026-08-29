import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { BarChart3, PieChart, TrendingUp, Download } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Reports & Business Intelligence Analytics</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time executive summaries, revenue vs expenditure trend charts, and exportable BI dashboards.</p>
        </div>
        <button className="btn btn-primary">
          <Download size={16} />
          <span>Export BI Summary (PDF)</span>
        </button>
      </div>

      <div className="grid-4">
        <StatCard title="Total Revenue" value="$1,250,000.00" trend="+18.2%" isPositive={true} icon={<TrendingUp size={20} />} />
        <StatCard title="Total Operating Expenses" value="$680,000.00" trend="-4.1% cost reduction" isPositive={true} icon={<BarChart3 size={20} />} />
        <StatCard title="Net Profit Margin" value="45.6%" trend="High Profitability" isPositive={true} icon={<PieChart size={20} />} />
        <StatCard title="Inventory Asset Value" value="$210,000.00" trend="Balanced" isPositive={true} icon={<BarChart3 size={20} />} />
      </div>
    </div>
  );
};
