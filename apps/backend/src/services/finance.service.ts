import { ChartOfAccount, JournalEntry, JournalEntryItem } from '@erp/shared';

const MOCK_ACCOUNTS: ChartOfAccount[] = [
  { id: 'acc-1000', accountCode: '1000', accountName: 'Cash and Cash Equivalents', accountType: 'ASSET', balance: 450000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-1100', accountCode: '1100', accountName: 'Accounts Receivable', accountType: 'ASSET', balance: 125000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-1200', accountCode: '1200', accountName: 'Inventory Asset', accountType: 'ASSET', balance: 210000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-2000', accountCode: '2000', accountName: 'Accounts Payable', accountType: 'LIABILITY', balance: 85000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-3000', accountCode: '3000', accountName: 'Common Stock Equity', accountType: 'EQUITY', balance: 500000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-4000', accountCode: '4000', accountName: 'Sales Revenue', accountType: 'REVENUE', balance: 650000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'acc-5000', accountCode: '5000', accountName: 'Payroll Expense', accountType: 'EXPENSE', balance: 320000.0, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

export class FinanceService {
  public static async getChartOfAccounts(): Promise<ChartOfAccount[]> {
    return MOCK_ACCOUNTS;
  }

  public static async postJournalEntry(
    description: string,
    items: Array<{ accountCode: string; debit: number; credit: number }>,
    postedBy: string
  ): Promise<JournalEntry> {
    let totalDebit = 0;
    let totalCredit = 0;

    for (const item of items) {
      totalDebit += item.debit;
      totalCredit += item.credit;
    }

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      throw new Error(`Double-entry balance error. Total debits ($${totalDebit}) must equal total credits ($${totalCredit}).`);
    }

    const journalItems: JournalEntryItem[] = items.map((item) => {
      const acc = MOCK_ACCOUNTS.find((a) => a.accountCode === item.accountCode);
      return {
        accountId: acc?.id || 'acc-unknown',
        accountCode: item.accountCode,
        accountName: acc?.accountName || 'Unknown Account',
        debit: item.debit,
        credit: item.credit
      };
    });

    const entry: JournalEntry = {
      id: `je-${Date.now()}`,
      entryNumber: `JE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      entryDate: new Date().toISOString(),
      description,
      items: journalItems,
      totalDebit,
      totalCredit,
      postedBy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    return entry;
  }
}
