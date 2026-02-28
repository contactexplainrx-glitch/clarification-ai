import { differenceInDays, parseISO, isAfter, isBefore, addDays, startOfDay, format, isSameDay } from 'date-fns';
import { CycleLog, SymptomLog, SleepLog, Medication, MedicationLog, HotFlashLog } from '../types';

// Cycle Intelligence
export const calculateCycleDay = (cycleLogs: CycleLog[], targetDate: Date): number | null => {
  if (cycleLogs.length === 0) return null;
  // Find the most recent cycle start date before or on targetDate
  const sortedLogs = [...cycleLogs].sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
  const currentCycle = sortedLogs.find(log => !isAfter(parseISO(log.start_date), targetDate));
  
  if (!currentCycle) return null;
  return differenceInDays(targetDate, parseISO(currentCycle.start_date)) + 1;
};

export const calculateAverageCycleLength = (cycleLogs: CycleLog[]): number | null => {
  if (cycleLogs.length < 2) return null;
  const sortedLogs = [...cycleLogs].sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
  
  let totalDays = 0;
  let count = 0;
  
  // Calculate length between consecutive starts
  for (let i = 0; i < Math.min(sortedLogs.length - 1, 3); i++) {
    const current = parseISO(sortedLogs[i].start_date);
    const previous = parseISO(sortedLogs[i+1].start_date);
    totalDays += differenceInDays(current, previous);
    count++;
  }
  
  return count > 0 ? Math.round(totalDays / count) : null;
};

export const predictNextPeriod = (cycleLogs: CycleLog[]): Date | null => {
  if (cycleLogs.length === 0) return null;
  const avgLength = calculateAverageCycleLength(cycleLogs) || 28; // Default 28 if not enough data
  const sortedLogs = [...cycleLogs].sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
  const lastStart = parseISO(sortedLogs[0].start_date);
  return addDays(lastStart, avgLength);
};

// Medication Adherence
export const calculateMedicationAdherence = (medications: Medication[], logs: MedicationLog[], date: Date): number => {
  if (medications.length === 0) return 100;
  
  const dateStr = format(date, 'yyyy-MM-dd');
  const todaysLogs = logs.filter(l => l.date === dateStr);
  
  let takenCount = 0;
  let totalCount = medications.length;
  
  medications.forEach(med => {
    const log = todaysLogs.find(l => l.medication_id === med.id);
    if (log && log.status === 'Taken') {
      takenCount++;
    }
  });
  
  return Math.round((takenCount / totalCount) * 100);
};

// Weekly Insights
export const generateWeeklyInsights = (
  symptomLogs: SymptomLog[],
  sleepLogs: SleepLog[],
  medications: Medication[],
  medicationLogs: MedicationLog[],
  cycleLogs: CycleLog[],
  hotFlashLogs: HotFlashLog[],
  targetDate: Date
) => {
  const weekStart = addDays(targetDate, -7);
  
  // Filter logs for the last 7 days
  const recentSymptoms = symptomLogs.filter(l => isAfter(parseISO(l.date), weekStart) && !isAfter(parseISO(l.date), targetDate));
  const recentSleep = sleepLogs.filter(l => isAfter(parseISO(l.date), weekStart) && !isAfter(parseISO(l.date), targetDate));
  const recentHotFlashes = hotFlashLogs.filter(l => isAfter(parseISO(l.date), weekStart) && !isAfter(parseISO(l.date), targetDate));
  
  // Total symptoms
  const totalSymptoms = recentSymptoms.length;
  
  // Most frequent symptom
  const symptomCounts: Record<string, number> = {};
  recentSymptoms.forEach(s => {
    symptomCounts[s.symptom_type] = (symptomCounts[s.symptom_type] || 0) + 1;
  });
  let mostFrequentSymptom = 'None';
  let maxCount = 0;
  for (const [type, count] of Object.entries(symptomCounts)) {
    if (count > maxCount) {
      maxCount = count;
      mostFrequentSymptom = type;
    }
  }
  
  // Average sleep
  const avgSleep = recentSleep.length > 0 
    ? (recentSleep.reduce((sum, log) => sum + log.hours, 0) / recentSleep.length).toFixed(1)
    : 'N/A';
    
  // Adherence
  let totalMeds = 0;
  let takenMeds = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(weekStart, i + 1);
    const dateStr = format(d, 'yyyy-MM-dd');
    const todaysLogs = medicationLogs.filter(l => l.date === dateStr);
    totalMeds += medications.length;
    takenMeds += todaysLogs.filter(l => l.status === 'Taken').length;
  }
  const adherence = totalMeds > 0 ? Math.round((takenMeds / totalMeds) * 100) : 100;
  
  // Hot flash trend
  const totalHotFlashes = recentHotFlashes.reduce((sum, log) => sum + log.count, 0);
  
  return {
    totalSymptoms,
    mostFrequentSymptom,
    avgSleep,
    adherence,
    totalHotFlashes
  };
};
