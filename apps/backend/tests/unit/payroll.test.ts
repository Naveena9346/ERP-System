import { describe, it, expect } from 'vitest';
import { PayrollService, STANDARD_TAX_BRACKETS } from '../../src/services/payroll.service.js';

describe('Payroll Engine Unit Tests', () => {
  it('should correctly calculate progressive statutory tax for annual salaries', () => {
    // $25,000 salary falls completely in 10% bracket => $2,500 tax
    const taxBracket1 = PayrollService.calculateStatutoryTax(25000);
    expect(taxBracket1).toBe(2500);

    // $50,000 salary: 10% of 30,000 ($3,000) + 18% of 20,000 ($3,600) => $6,600 tax
    const taxBracket2 = PayrollService.calculateStatutoryTax(50000);
    expect(taxBracket2).toBe(6600);
  });

  it('should compute complete payroll breakdown including overtime, taxes, insurance, and net pay', () => {
    const input = {
      baseSalary: 8000, // Monthly base salary ($96,000 annual)
      bonuses: 500,
      overtimeHours: 10, // 10 hours overtime
      hourlyRate: 50, // $50/hr base => $75/hr overtime => $750 overtime pay
      insuranceRate: 0.05 // 5% insurance deduction
    };

    const result = PayrollService.computePayroll(input);

    expect(result.grossSalary).toBe(9250); // 8000 + 500 + 750 = 9250
    expect(result.overtimePay).toBe(750);
    expect(result.insuranceDeductions).toBe(462.5); // 5% of 9250
    expect(result.netPay).toBeGreaterThan(0);
    expect(result.netPay).toBeLessThan(result.grossSalary);
  });
});
