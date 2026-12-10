export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  frequency: IncomeFrequency;
  date: string;
}

export type ExpenseCategory = 
'housing' 
| 'utilities' 
| 'transportation' 
| 'food' 
| 'entertainment' 
| 'healthcare' 
| 'insurance' 
| 'debt' 
| 'savings' 
| 'miscellaneous';

export type IncomeFrequency = 'weekly' | 'bi-weekly' | 'monthly' | 'yearly' | 'one-time';

export interface Expense {
   id: string;
   name: string;
   amount: number;
   category: ExpenseCategory;
   date: string;
   frequency: IncomeFrequency;
}

export interface SavingsGoal {
   id: string;
   name: string;
   targetAmount: number;
   currentAmount: number;
   targetDate: string;
   description?: string;
}

export type newIncomeSource = Omit<IncomeSource, 'id'>;

export type newExpense = Omit<Expense, 'id'>;

export type newSavingsGoal = Omit<SavingsGoal, 'id'>;

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface RootState{
   income: {
      sources: IncomeSource[];
      status: RequestStatus;
      error: string | null;
   },
   expenses: {
      items: Expense[];
      status: RequestStatus;
      error: string | null;
   },
   savings: {
      goals: SavingsGoal[];
      status: RequestStatus;
      error: string | null;
   },
}