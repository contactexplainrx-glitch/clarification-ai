export type User = {
  id: string;
  name: string;
  email: string;
};

export type CycleLog = {
  id: string;
  user_id: string;
  start_date: string; // ISO string
  end_date: string | null; // ISO string
};

export type SymptomType = 'Acne' | 'Diarrhea' | 'Panic Attack' | 'Headache' | 'Mood swings' | 'Cramps' | 'Hot flash' | string;

export type SymptomLog = {
  id: string;
  user_id: string;
  date: string; // ISO string
  symptom_type: SymptomType;
  severity: number; // 1-5
  notes?: string;
};

export type SleepLog = {
  id: string;
  user_id: string;
  date: string; // ISO string
  hours: number;
};

export type Medication = {
  id: string;
  user_id: string;
  name: string;
  dosage: string;
  schedule_time: string; // HH:mm format
};

export type MedicationStatus = 'Taken' | 'Skipped' | 'Overdue' | 'Pending';

export type MedicationLog = {
  id: string;
  medication_id: string;
  date: string; // YYYY-MM-DD
  status: MedicationStatus;
};

export type HotFlashLog = {
  id: string;
  user_id: string;
  date: string; // ISO string
  count: number;
};

export type TestLog = {
  id: string;
  user_id: string;
  type: string;
  date: string; // ISO string
  status: 'Pending' | 'Completed';
};
