import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { AttendanceRecord, AttendanceStatus } from '@erp/shared';

const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', date: '2026-08-28', clockIn: '08:55 AM', clockOut: '05:30 PM', workHours: 8.5, overtimeHours: 0.5, status: AttendanceStatus.PRESENT, createdAt: '2026-08-28', updatedAt: '2026-08-28' },
  { id: 'att-002', employeeId: 'emp-002', employeeName: 'David Miller', date: '2026-08-28', clockIn: '09:15 AM', clockOut: '05:00 PM', workHours: 7.75, overtimeHours: 0, status: AttendanceStatus.LATE, createdAt: '2026-08-28', updatedAt: '2026-08-28' }
];

export const AttendancePage: React.FC = () => {
  const columns: Column<AttendanceRecord>[] = [
    { header: 'Employee', accessorKey: 'employeeName' },
    { header: 'Date', accessorKey: 'date' },
    { header: 'Clock In', accessorKey: 'clockIn' },
    { header: 'Clock Out', accessorKey: 'clockOut' },
    { header: 'Work Hours', cell: (row) => `${row.workHours} hrs` },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Attendance & Timesheet Management</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time clock in/out tracking, work hours calculation, and late arrival reporting.</p>
      </div>

      <DataTable title="Daily Attendance Logs" data={MOCK_ATTENDANCE} columns={columns} />
    </div>
  );
};
