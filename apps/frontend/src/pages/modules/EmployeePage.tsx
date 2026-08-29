import React, { useState, useEffect } from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Modal } from '../../components/ui/Modal.js';
import { Employee, EmployeeStatus } from '@erp/shared';
import { Trash2, UserPlus, ShieldCheck } from 'lucide-react';

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'emp-001', employeeCode: 'EMP-1001', firstName: 'Sarah', lastName: 'Connor', email: 'sarah.connor@enterprise.com', phone: '+1 555-0101', departmentId: 'dept-eng', departmentName: 'Engineering & IT', designation: 'Senior Software Architect', joiningDate: '2022-01-15', salary: 135000.0, status: EmployeeStatus.ACTIVE, createdAt: '2022-01-15', updatedAt: '2026-08-01' },
  { id: 'emp-002', employeeCode: 'EMP-1002', firstName: 'David', lastName: 'Miller', email: 'david.miller@enterprise.com', phone: '+1 555-0102', departmentId: 'dept-fin', departmentName: 'Finance & Accounting', designation: 'Lead Financial Analyst', joiningDate: '2021-06-01', salary: 95000.0, status: EmployeeStatus.ACTIVE, createdAt: '2021-06-01', updatedAt: '2026-08-01' },
  { id: 'emp-003', employeeCode: 'EMP-1003', firstName: 'Alex', lastName: 'Rodriguez', email: 'alex.r@enterprise.com', phone: '+1 555-0103', departmentId: 'dept-sales', departmentName: 'Sales & Marketing', designation: 'Account Executive', joiningDate: '2023-03-10', salary: 82000.0, status: EmployeeStatus.PROBATION, createdAt: '2023-03-10', updatedAt: '2026-08-01' }
];

export const EmployeePage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    departmentName: 'Engineering & IT',
    designation: '',
    salary: '85000'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/employees')
      .then((res) => res.json())
      .then((data) => {
        if (data.data && Array.isArray(data.data)) {
          setEmployees(data.data);
        }
      })
      .catch(() => {
        // Fallback to local state
      });
  }, []);

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) return;

    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      employeeCode: `EMP-${1000 + employees.length + 1}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: '+1 555-0199',
      departmentId: 'dept-gen',
      departmentName: formData.departmentName,
      designation: formData.designation || 'Software Engineer',
      joiningDate: new Date().toISOString().split('T')[0],
      salary: parseFloat(formData.salary) || 85000,
      status: EmployeeStatus.ACTIVE,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setEmployees([newEmp, ...employees]);
    setIsModalOpen(false);
    setFormData({ firstName: '', lastName: '', email: '', departmentName: 'Engineering & IT', designation: '', salary: '85000' });
  };

  const handleDelete = (id: string) => {
    setEmployees(employees.filter((e) => e.id !== id));
  };

  const columns: Column<Employee>[] = [
    { header: 'Code', accessorKey: 'employeeCode' },
    { header: 'Full Name', cell: (row) => `${row.firstName} ${row.lastName}` },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Department', accessorKey: 'departmentName' },
    { header: 'Designation', accessorKey: 'designation' },
    { header: 'Salary', cell: (row) => `$${row.salary ? row.salary.toLocaleString() : '0'}` },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status ? row.status.toLowerCase() : 'active'}`}>{row.status || 'ACTIVE'}</span> },
    {
      header: 'Actions',
      cell: (row) => (
        <button
          onClick={() => handleDelete(row.id)}
          className="btn btn-outline"
          style={{ padding: '4px 8px', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
          title="Delete Employee"
        >
          <Trash2 size={14} />
        </button>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Employee Directory</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage personnel profiles, designations, department linkages, and employment status.</p>
        </div>
      </div>

      <DataTable
        title="Personnel Directory"
        data={employees}
        columns={columns}
        searchPlaceholder="Search employees by name, email, code..."
        onAddClick={() => setIsModalOpen(true)}
        addButtonLabel="Add Employee"
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Employee">
        <form onSubmit={handleAddEmployee} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>First Name</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="e.g. John"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Last Name</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="e.g. Doe"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Work Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. john.doe@enterprise.com"
              style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Department</label>
              <select
                value={formData.departmentName}
                onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })}
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              >
                <option value="Engineering & IT">Engineering & IT</option>
                <option value="Finance & Accounting">Finance & Accounting</option>
                <option value="Sales & Marketing">Sales & Marketing</option>
                <option value="Human Resources">Human Resources</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Designation</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="e.g. Product Manager"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Annual Base Salary ($)</label>
            <input
              type="number"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
              placeholder="85000"
              style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">Save Employee</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
