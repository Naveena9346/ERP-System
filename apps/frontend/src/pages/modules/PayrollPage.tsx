import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { PayrollRecord } from '@erp/shared';

const MOCK_PAYROLL: PayrollRecord[] = [
  { id: 'pay-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', payPeriodMonth: 8, payPeriodYear: 2026, baseSalary: 11250.0, bonuses: 500.0, overtimePay: 750.0, taxDeductions: 2200.0, insuranceDeductions: 562.5, otherDeductions: 0, netPay: 9737.5, isPaid: true, paymentDate: '2026-08-28', createdAt: '2026-08-28', updatedAt: '2026-08-28' },
  { id: 'pay-002', employeeId: 'emp-002', employeeName: 'David Miller', payPeriodMonth: 8, payPeriodYear: 2026, baseSalary: 7916.67, bonuses: 0, overtimePay: 0, taxDeductions: 1350.0, insuranceDeductions: 395.83, otherDeductions: 0, netPay: 6170.84, isPaid: false, createdAt: '2026-08-28', updatedAt: '2026-08-28' }
];

export const PayrollPage: React.FC = () => {
  const columns: Column<PayrollRecord>[] = [
    { header: 'Employee', accessorKey: 'employeeName' },
    { header: 'Period', cell: (row) => `${row.payPeriodMonth}/${row.payPeriodYear}` },
    { header: 'Base Salary', cell: (row) => `$${row.baseSalary.toLocaleString()}` },
    { header: 'Overtime', cell: (row) => `$${row.overtimePay.toLocaleString()}` },
    { header: 'Tax Deductions', cell: (row) => `$${row.taxDeductions.toLocaleString()}` },
    { header: 'Net Pay', cell: (row) => <strong style={{ color: 'var(--success)' }}>${row.netPay.toLocaleString()}</strong> },
    { header: 'Status', cell: (row) => <span className={`badge ${row.isPaid ? 'paid' : 'pending'}`}>{row.isPaid ? 'PAID' : 'PENDING'}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Payroll & Compensation Engine</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Automated salary calculations, statutory tax withholdings, deductions, and payslip generation.</p>
      </div>

      <DataTable title="August 2026 Payroll Execution" data={MOCK_PAYROLL} columns={columns} />
    </div>
  );
};
