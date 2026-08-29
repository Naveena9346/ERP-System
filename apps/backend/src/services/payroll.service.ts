import { PayrollRecord } from '@erp/shared';
import { EmployeeService } from './employee.service.js';

export interface TaxBracket {
  min: number;
  max: number;
  rate: number;
}

export const STANDARD_TAX_BRACKETS: TaxBracket[] = [
  { min: 0, max: 30000, rate: 0.10 },
  { min: 30000, max: 75000, rate: 0.18 },
  { min: 75000, max: 150000, rate: 0.25 },
  { min: 150000, max: Infinity, rate: 0.32 }
];

export interface CalculationInput {
  baseSalary: number;
  bonuses?: number;
  overtimeHours?: number;
  hourlyRate?: number;
  insuranceRate?: number;
}

export class PayrollService {
  /**
   * Computes statutory progressive tax deductions based on annual salary equivalent
   */
  public static calculateStatutoryTax(annualSalary: number): number {
    let tax = 0;
    for (const bracket of STANDARD_TAX_BRACKETS) {
      if (annualSalary > bracket.min) {
        const taxableInBracket = Math.min(annualSalary, bracket.max) - bracket.min;
        tax += taxableInBracket * bracket.rate;
      }
    }
    return Math.round(tax * 100) / 100;
  }

  /**
   * Full payroll calculation engine computing gross salary, overtime, taxes, insurance, net pay
   */
  public static computePayroll(input: CalculationInput): {
    grossSalary: number;
    overtimePay: number;
    taxDeductions: number;
    insuranceDeductions: number;
    netPay: number;
  } {
    const bonuses = input.bonuses || 0;
    const overtimeHours = input.overtimeHours || 0;
    const hourlyRate = input.hourlyRate || (input.baseSalary / 160);
    const overtimePay = Math.round(overtimeHours * hourlyRate * 1.5 * 100) / 100;

    const monthlyGross = input.baseSalary + bonuses + overtimePay;
    const annualGross = monthlyGross * 12;

    const annualTax = this.calculateStatutoryTax(annualGross);
    const monthlyTax = Math.round((annualTax / 12) * 100) / 100;

    const insuranceRate = input.insuranceRate ?? 0.05; // 5% standard insurance deduction
    const insuranceDeductions = Math.round(monthlyGross * insuranceRate * 100) / 100;

    const netPay = Math.round((monthlyGross - monthlyTax - insuranceDeductions) * 100) / 100;

    return {
      grossSalary: monthlyGross,
      overtimePay,
      taxDeductions: monthlyTax,
      insuranceDeductions,
      netPay
    };
  }

  public static async generateMonthlyPayroll(month: number, year: number): Promise<PayrollRecord[]> {
    const employees = await EmployeeService.getAll();
    const records: PayrollRecord[] = [];

    for (const emp of employees) {
      const computed = this.computePayroll({ baseSalary: emp.salary / 12 });

      records.push({
        id: `pay-${emp.id}-${month}-${year}`,
        employeeId: emp.id,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        payPeriodMonth: month,
        payPeriodYear: year,
        baseSalary: emp.salary / 12,
        bonuses: 0,
        overtimePay: computed.overtimePay,
        taxDeductions: computed.taxDeductions,
        insuranceDeductions: computed.insuranceDeductions,
        otherDeductions: 0,
        netPay: computed.netPay,
        isPaid: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return records;
  }
}
