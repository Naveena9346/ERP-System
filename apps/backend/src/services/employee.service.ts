import { Employee, EmployeeStatus } from '@erp/shared';

export interface CreateEmployeeDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  designation: string;
  joiningDate: string;
  salary: number;
}

const MOCK_EMPLOYEES: Map<string, Employee> = new Map([
  [
    'emp-001',
    {
      id: 'emp-001',
      employeeCode: 'EMP-1001',
      firstName: 'Sarah',
      lastName: 'Connor',
      email: 'sarah.connor@enterprise.com',
      phone: '+1 555-0101',
      departmentId: 'dept-eng',
      departmentName: 'Engineering & IT',
      designation: 'Senior Software Architect',
      joiningDate: '2022-01-15',
      salary: 135000.0,
      status: EmployeeStatus.ACTIVE,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  [
    'emp-002',
    {
      id: 'emp-002',
      employeeCode: 'EMP-1002',
      firstName: 'David',
      lastName: 'Miller',
      email: 'david.miller@enterprise.com',
      phone: '+1 555-0102',
      departmentId: 'dept-fin',
      departmentName: 'Finance & Accounting',
      designation: 'Lead Financial Analyst',
      joiningDate: '2021-06-01',
      salary: 95000.0,
      status: EmployeeStatus.ACTIVE,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
]);

export class EmployeeService {
  public static async getAll(filterStatus?: EmployeeStatus): Promise<Employee[]> {
    const list = Array.from(MOCK_EMPLOYEES.values());
    if (filterStatus) {
      return list.filter((e) => e.status === filterStatus);
    }
    return list;
  }

  public static async getById(id: string): Promise<Employee | null> {
    return MOCK_EMPLOYEES.get(id) || null;
  }

  public static async create(dto: CreateEmployeeDTO): Promise<Employee> {
    const existing = Array.from(MOCK_EMPLOYEES.values()).find((e) => e.email.toLowerCase() === dto.email.toLowerCase());
    if (existing) {
      throw new Error(`Employee with email '${dto.email}' already exists.`);
    }

    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      employeeCode: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      phone: dto.phone,
      departmentId: dto.departmentId,
      designation: dto.designation,
      joiningDate: dto.joiningDate,
      salary: dto.salary,
      status: EmployeeStatus.ACTIVE,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    MOCK_EMPLOYEES.set(newEmp.id, newEmp);
    return newEmp;
  }

  public static async updateStatus(id: string, status: EmployeeStatus): Promise<Employee> {
    const emp = MOCK_EMPLOYEES.get(id);
    if (!emp) {
      throw new Error(`Employee with ID '${id}' not found.`);
    }
    emp.status = status;
    emp.updatedAt = new Date().toISOString();
    MOCK_EMPLOYEES.set(id, emp);
    return emp;
  }
}
