
export interface Exam {
  name: string;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  course: string;
  completed: boolean;
  createdAt: number;
  terminatedAt?: number;
  due: string; // The specific date for the scheduler (YYYY-MM-DD)
  startTime?: string; // HH:mm format
  duration?: number;  // Minutes
  priority: 'CRITICAL' | 'STANDARD' | 'LOW';
}

export interface Contact {
    id: string;
    name: string;
    level: 1 | 2 | 3 | 4;
    lastContact: number;
    scheduledTime: string;
    purpose: string;
    intel: string;
    app: string;
}

export interface NewsArticle {
  title: string;
  summary: string;
  url: string;
}

export interface Resource {
    id: string;
    title: string;
    course: string;
    type: 'pdf' | 'link' | 'summary';
    url?: string;
    content?: string;
}

export interface Expense {
    id: string;
    item: string;
    amount: number;
    timestamp: number;
    futureValue: number;
    sacrifice: string;
}

export interface DisciplineStats {
    salah: number;
    discipline: number;
    spending: number;
    distraction: number;
    networking: number;
}

export interface HealthData {
  steps: number;
  stepGoal: number;
  heartPoints: number;
  sleepHours: number;
  calories: number;
  lastSync: number;
}

export interface ActivityLog {
  id: string;
  timestamp: number;
  type: 'TASK' | 'PRAYER' | 'CONTACT' | 'FINANCE' | 'SYSTEM';
  description: string;
  status: 'SUCCESS' | 'WARNING' | 'CRITICAL' | 'INFO';
}
