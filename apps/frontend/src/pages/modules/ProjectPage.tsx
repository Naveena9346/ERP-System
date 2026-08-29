import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Project } from '@erp/shared';

const MOCK_PROJECTS: Project[] = [
  { id: 'proj-001', name: 'ERP System Upgrade 2.0', code: 'PRJ-ERP-01', description: 'Migrating legacy ERP monolith to cloud microservices', departmentId: 'dept-eng', departmentName: 'Engineering & IT', projectManagerId: 'emp-001', projectManagerName: 'Sarah Connor', startDate: '2026-06-01', endDate: '2026-12-31', budget: 250000.0, spent: 85000.0, status: 'IN_PROGRESS', completionPercentage: 45.0, createdAt: '2026-06-01', updatedAt: '2026-08-01' }
];

export const ProjectPage: React.FC = () => {
  const columns: Column<Project>[] = [
    { header: 'Code', accessorKey: 'code' },
    { header: 'Project Name', accessorKey: 'name' },
    { header: 'Manager', accessorKey: 'projectManagerName' },
    { header: 'Budget', cell: (row) => `$${row.budget.toLocaleString()}` },
    { header: 'Progress', cell: (row) => `${row.completionPercentage}%` },
    { header: 'Status', cell: (row) => <span className="badge active">{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Project Management</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Project charters, milestone tracking, resource allocation, and budget spent.</p>
      </div>

      <DataTable title="Active Enterprise Projects" data={MOCK_PROJECTS} columns={columns} />
    </div>
  );
};
