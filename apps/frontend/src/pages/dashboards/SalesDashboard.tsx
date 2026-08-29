import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { UserCheck, ShoppingCart, Receipt, TrendingUp } from 'lucide-react';

export const SalesDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>CRM & Sales Management Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Customer lead pipeline, sales order volume, quotations, and revenue conversion.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Active CRM Customers" value="128 Clients" trend="+14 new this quarter" isPositive={true} icon={<UserCheck size={20} />} />
        <StatCard title="Open Sales Orders" value="$340,000.00" trend="12 Orders Pending" isPositive={true} icon={<ShoppingCart size={20} />} />
        <StatCard title="Invoiced Value" value="$650,000.00" trend="88% Collection Rate" isPositive={true} icon={<Receipt size={20} />} />
        <StatCard title="Sales Target Attainment" value="114%" trend="Target Exceeded" isPositive={true} icon={<TrendingUp size={20} />} />
      </div>
    </div>
  );
};
