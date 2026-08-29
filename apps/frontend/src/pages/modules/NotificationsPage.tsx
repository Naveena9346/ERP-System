import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { SystemNotification } from '@erp/shared';

const MOCK_NOTIFS: SystemNotification[] = [
  { id: 'notif-001', userId: 'usr-admin-001', title: 'Low Stock Alert', message: 'Product SKU PROD-002 has fallen below reorder point (8 units left).', module: 'INVENTORY' as any, isRead: false, type: 'WARNING', createdAt: '2026-08-28 10:15:00', updatedAt: '2026-08-28 10:15:00' },
  { id: 'notif-002', userId: 'usr-admin-001', title: 'Leave Approval Required', message: 'Sarah Connor submitted a 5-day annual leave request.', module: 'LEAVE' as any, isRead: true, type: 'INFO', createdAt: '2026-08-27 14:20:00', updatedAt: '2026-08-27 14:20:00' }
];

export const NotificationsPage: React.FC = () => {
  const columns: Column<SystemNotification>[] = [
    { header: 'Title', accessorKey: 'title' },
    { header: 'Message', accessorKey: 'message' },
    { header: 'Module', accessorKey: 'module' },
    { header: 'Type', cell: (row) => <span className={`badge ${row.type === 'WARNING' ? 'late' : 'active'}`}>{row.type}</span> },
    { header: 'Timestamp', accessorKey: 'createdAt' }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Notifications Center</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>System alert triggers, low stock warnings, leave approval requests, and task assignments.</p>
      </div>

      <DataTable title="System Notifications" data={MOCK_NOTIFS} columns={columns} />
    </div>
  );
};
