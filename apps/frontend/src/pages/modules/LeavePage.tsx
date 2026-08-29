import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { LeaveRequest, LeaveType, RequestStatus } from '@erp/shared';

const MOCK_LEAVES: LeaveRequest[] = [
  { id: 'lv-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', leaveType: LeaveType.ANNUAL, startDate: '2026-09-01', endDate: '2026-09-05', totalDays: 5, reason: 'Family vacation', status: RequestStatus.PENDING, createdAt: '2026-08-25', updatedAt: '2026-08-25' }
];

export const LeavePage: React.FC = () => {
  const columns: Column<LeaveRequest>[] = [
    { header: 'Employee', accessorKey: 'employeeName' },
    { header: 'Leave Type', accessorKey: 'leaveType' },
    { header: 'Start Date', accessorKey: 'startDate' },
    { header: 'End Date', accessorKey: 'endDate' },
    { header: 'Duration', cell: (row) => `${row.totalDays} Days` },
    { header: 'Reason', accessorKey: 'reason' },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Leave Management Portal</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Employee leave applications, approval chains, and leave balance tracking.</p>
      </div>

      <DataTable title="Leave Applications" data={MOCK_LEAVES} columns={columns} />
    </div>
  );
};
