import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { Landmark, Receipt, CreditCard, DollarSign } from 'lucide-react';

export const AccountantDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Financial Ledger & Accounting Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Accounts receivable/payable, double-entry bookkeeping, invoice status, and expense claims.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Cash & Bank Balance" value="$450,000.00" trend="Account 1000" isPositive={true} icon={<Landmark size={20} />} />
        <StatCard title="Accounts Receivable" value="$125,000.00" trend="3 Overdue Invoices" isPositive={false} icon={<Receipt size={20} />} />
        <StatCard title="Accounts Payable" value="$85,000.00" trend="Due in 30 Days" isPositive={true} icon={<CreditCard size={20} />} />
        <StatCard title="Monthly Expense Claims" value="$14,250.00" trend="6 Pending Approval" isPositive={false} icon={<DollarSign size={20} />} />
      </div>
    </div>
  );
};
