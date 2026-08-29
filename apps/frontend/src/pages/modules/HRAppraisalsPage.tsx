import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { HRPerformanceReview, HRAppraisalRating } from '@erp/shared';

const MOCK_REVIEWS: HRPerformanceReview[] = [
  { id: 'rev-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', reviewerId: 'mgr-01', reviewerName: 'VP Engineering', reviewPeriod: '2026 Q2', goalsAchieved: 'Delivered microservices refactoring 2 weeks ahead of target.', areasOfImprovement: 'Expand cross-team mentorship.', rating: HRAppraisalRating.EXCEEDS, createdAt: '2026-07-01', updatedAt: '2026-07-01' }
];

export const HRAppraisalsPage: React.FC = () => {
  const columns: Column<HRPerformanceReview>[] = [
    { header: 'Employee', accessorKey: 'employeeName' },
    { header: 'Period', accessorKey: 'reviewPeriod' },
    { header: 'Reviewer', accessorKey: 'reviewerName' },
    { header: 'Goals Achieved', accessorKey: 'goalsAchieved' },
    { header: 'Rating', cell: (row) => <span className="badge active">{row.rating}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>HR Performance Appraisals</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Employee performance reviews, appraisal ratings, and goal tracking.</p>
      </div>

      <DataTable title="Performance Reviews" data={MOCK_REVIEWS} columns={columns} />
    </div>
  );
};
