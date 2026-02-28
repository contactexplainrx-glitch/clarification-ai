import {
  User,
  CycleLog,
  SymptomLog,
  SleepLog,
  Medication,
  MedicationLog,
  HotFlashLog,
  TestLog,
} from './types';

const STORAGE_KEY = 'clarification_db';

export interface Database {
  user: User | null;
  cycleLogs: CycleLog[];
  symptomLogs: SymptomLog[];
  sleepLogs: SleepLog[];
  medications: Medication[];
  medicationLogs: MedicationLog[];
  hotFlashLogs: HotFlashLog[];
  testLogs: TestLog[];
}

const defaultDB: Database = {
  user: { id: 'u1', name: 'Jane Doe', email: 'jane@example.com' },
  cycleLogs: [
    { id: 'c1', user_id: 'u1', start_date: '2025-12-01T00:00:00.000Z', end_date: '2025-12-05T00:00:00.000Z' },
    { id: 'c2', user_id: 'u1', start_date: '2025-12-29T00:00:00.000Z', end_date: '2026-01-03T00:00:00.000Z' },
    { id: 'c3', user_id: 'u1', start_date: '2026-01-27T00:00:00.000Z', end_date: '2026-02-01T00:00:00.000Z' },
    { id: 'c4', user_id: 'u1', start_date: '2026-02-24T00:00:00.000Z', end_date: null }
  ],
  symptomLogs: [
    { id: 's1', user_id: 'u1', date: new Date().toISOString().split('T')[0], symptom_type: 'Cramps', severity: 3 },
    { id: 's2', user_id: 'u1', date: new Date().toISOString().split('T')[0], symptom_type: 'Headache', severity: 2 }
  ],
  sleepLogs: [
    { id: 'sl1', user_id: 'u1', date: new Date().toISOString().split('T')[0], hours: 6.5 },
    { id: 'sl2', user_id: 'u1', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], hours: 7.0 },
    { id: 'sl3', user_id: 'u1', date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], hours: 5.5 },
    { id: 'sl4', user_id: 'u1', date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], hours: 8.0 },
  ],
  medications: [
    { id: 'm1', user_id: 'u1', name: 'Prenatal Vitamin', dosage: '1 Pill', schedule_time: '08:00' },
    { id: 'm2', user_id: 'u1', name: 'Iron Supplement', dosage: '1 Tablet', schedule_time: '20:00' }
  ],
  medicationLogs: [
    { id: 'ml1', medication_id: 'm1', date: new Date().toISOString().split('T')[0], status: 'Taken' }
  ],
  hotFlashLogs: [
    { id: 'hf1', user_id: 'u1', date: new Date().toISOString().split('T')[0], count: 2 },
    { id: 'hf2', user_id: 'u1', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], count: 1 },
    { id: 'hf3', user_id: 'u1', date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], count: 3 },
    { id: 'hf4', user_id: 'u1', date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], count: 0 },
    { id: 'hf5', user_id: 'u1', date: new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0], count: 2 },
    { id: 'hf6', user_id: 'u1', date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], count: 4 },
    { id: 'hf7', user_id: 'u1', date: new Date(Date.now() - 86400000 * 6).toISOString().split('T')[0], count: 1 },
  ],
  testLogs: [
    { id: 't1', user_id: 'u1', type: 'Ovulation Test', date: new Date().toISOString(), status: 'Pending' }
  ],
};

export const loadDB = (): Database => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return defaultDB;
  try {
    return JSON.parse(data) as Database;
  } catch {
    return defaultDB;
  }
};

export const saveDB = (db: Database) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};
