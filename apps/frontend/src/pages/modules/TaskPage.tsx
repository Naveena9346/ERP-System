import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { TaskItem, TaskPriority, TaskStatus } from '@erp/shared';

const MOCK_TASKS: TaskItem[] = [
  { id: 'tsk-001', projectId: 'proj-001', projectName: 'ERP System Upgrade 2.0', title: 'Implement RBAC Auth Middleware', description: 'Enforce permission matrix across all 24 backend modules', assigneeId: 'emp-001', assigneeName: 'Sarah Connor', priority: TaskPriority.CRITICAL, status: TaskStatus.IN_PROGRESS, dueDate: '2026-09-10', estimatedHours: 20, loggedHours: 12, createdAt: '2026-08-20', updatedAt: '2026-08-28' }
];

export const TaskPage: React.FC = () => {
  const columns: Column<TaskItem>[] = [
    { header: 'Task Title', accessorKey: 'title' },
    { header: 'Project', accessorKey: 'projectName' },
    { header: 'Assignee', accessorKey: 'assigneeName' },
    { header: 'Priority', cell: (row) => <span className={`badge ${row.priority === 'CRITICAL' ? 'rejected' : 'active'}`}>{row.priority}</span> },
    { header: 'Status', cell: (row) => <span className="badge pending">{row.status}</span> },
    { header: 'Due Date', accessorKey: 'dueDate' }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Task & Work Item Tracking</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Kanban task assignments, logged work hours, priority queues, and deadlines.</p>
      </div>

      <DataTable title="Task Board Backlog" data={MOCK_TASKS} columns={columns} />
    </div>
  );
};
