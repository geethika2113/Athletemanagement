
import { PerformanceMetric, Injury, FinancialEntry, CareerMilestone } from './types';

export const INITIAL_METRICS: PerformanceMetric[] = [
  { date: '2023-10-01', speed: 28.5, stamina: 82, agility: 75, recovery: 90 },
  { date: '2023-11-01', speed: 29.2, stamina: 85, agility: 78, recovery: 85 },
  { date: '2023-12-01', speed: 29.8, stamina: 84, agility: 80, recovery: 80 },
  { date: '2024-01-01', speed: 30.5, stamina: 88, agility: 82, recovery: 92 },
  { date: '2024-02-01', speed: 31.2, stamina: 90, agility: 85, recovery: 88 },
];

export const INITIAL_INJURIES: Injury[] = [
  {
    id: '1',
    type: 'Hamstring Strain',
    dateOccurred: '2023-12-15',
    status: 'Cleared',
    notes: 'Grade 1 strain during sprint drills.',
    rehabPlan: ['Rest 7 days', 'Physio assessment', 'Progressive loading']
  },
  {
    id: '2',
    type: 'Ankle Sprain',
    dateOccurred: '2024-02-20',
    status: 'Recovering',
    notes: 'Lateral ankle sprain during agility training.',
    rehabPlan: ['Icing protocol', 'Balance exercises', 'Swimming for cardio']
  }
];

export const INITIAL_FINANCIALS: FinancialEntry[] = [
  { id: '1', category: 'Sponsorship', amount: 5000, date: '2024-01-15', type: 'Income' },
  { id: '2', category: 'Medical', amount: 450, date: '2024-01-20', type: 'Expense' },
  { id: '3', category: 'Prize', amount: 2500, date: '2024-02-05', type: 'Income' },
  { id: '4', category: 'Equipment', amount: 1200, date: '2024-02-10', type: 'Expense' },
];

export const INITIAL_MILESTONES: CareerMilestone[] = [
  { id: '1', title: 'Qualify for Nationals', targetDate: '2024-06-01', completed: false, category: 'Competition' },
  { id: '2', title: 'Nike Brand Partnership', targetDate: '2024-03-15', completed: true, category: 'Contract' },
  { id: '3', title: 'Achieve Sub-10s 100m', targetDate: '2024-08-15', completed: false, category: 'Skill' },
];
