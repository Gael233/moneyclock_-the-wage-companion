export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
}

export interface UserSettings {
  monthlySalary: number;
  workingDaysPerMonth: number;
  workingHoursPerDay: number;
  startHour: number; // 0-23
  startMinute: number; // 0-59
  currencySymbol: string;
}

export const DEFAULT_SETTINGS: UserSettings = {
  monthlySalary: 5000,
  workingDaysPerMonth: 22,
  workingHoursPerDay: 8,
  startHour: 9,
  startMinute: 0,
  currencySymbol: '¥',
};

export interface QuoteData {
  text: string;
  author: string;
}