
export interface PerformanceMetric {
  date: string;
  speed: number;
  stamina: number;
  agility: number;
  recovery: number;
}

export interface Injury {
  id: string;
  type: string;
  dateOccurred: string;
  status: 'Active' | 'Recovering' | 'Cleared';
  notes: string;
  rehabPlan: string[];
}

export interface FinancialEntry {
  id: string;
  category: 'Sponsorship' | 'Prize' | 'Equipment' | 'Travel' | 'Medical';
  amount: number;
  date: string;
  type: 'Income' | 'Expense';
}

export interface CareerMilestone {
  id: string;
  title: string;
  targetDate: string;
  completed: boolean;
  category: 'Competition' | 'Contract' | 'Skill';
}

export type AppView = 'Dashboard' | 'Injuries' | 'Career' | 'Financial' | 'AI';
