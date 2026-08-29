import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { SystemAuditLog, UserRole, ERPModule } from '@erp/shared';

const MOCK_AUDITS: SystemAuditLog[] = [
  { id: 'aud-001', userId: 'usr-admin-001', userName: 'Super Administrator', userRole: UserRole.SUPER_ADMIN, action: 'UPDATE_SYSTEM_SETTINGS', module: ERPModule.SETTINGS, details: 'Updated default tax rate to 10%', ipAddress: '127.0.0.1', createdAt: '2026-08-29 09:12:00', updatedAt: '2026-08-29 09:12:00' },
  { id: 'aud-002', userId: 'usr-acct-002', userName: 'David Miller', userRole: UserRole.ACCOUNTANT, action: 'EXECUTE_PAYROLL', module: ERPModule.PAYROLL, details: 'Generated August 2026 payroll run', ipAddress: '192.168.1.45', createdAt: '2026-08-28 16:45:00', updatedAt: '2026-08-28 16:45:00' }
];

export const AuditLogPage: React.FC = () => {
  const columns: Column<SystemAuditLog>[] = [
    { header: 'User', accessorKey: 'userName' },
    { header: 'Role', cell: (row) => <span className="badge active">{row.userRole}</span> },
    { header: 'Action', accessorKey: 'action' },
    { header: 'Module', accessorKey: 'module' },
    { header: 'Details', accessorKey: 'details' },
    { header: 'IP Address', accessorKey: 'ipAddress' },
    { header: 'Timestamp', accessorKey: 'createdAt' }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>System Audit Logs</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Immutable security audit trail recording every entity creation, update, and execution.</p>
      </div>

      <DataTable title="Security Activity Trail" data={MOCK_AUDITS} columns={columns} />
    </div>
  );
};
