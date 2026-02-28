import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Database, loadDB, saveDB } from '../utils/storage';
import { CycleLog, SymptomLog, SleepLog, Medication, MedicationLog, HotFlashLog, TestLog } from '../types';
import { format } from 'date-fns';

interface AppContextType extends Database {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  addCycleLog: (log: Omit<CycleLog, 'id'>) => void;
  addSymptomLog: (log: Omit<SymptomLog, 'id'>) => void;
  addSleepLog: (log: Omit<SleepLog, 'id'>) => void;
  addMedication: (med: Omit<Medication, 'id'>) => void;
  updateMedicationLog: (medId: string, date: string, status: MedicationLog['status']) => void;
  addHotFlashLog: (log: Omit<HotFlashLog, 'id'>) => void;
  addTestLog: (log: Omit<TestLog, 'id'>) => void;
  updateTestLog: (id: string, status: TestLog['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [db, setDb] = useState<Database>(loadDB());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    saveDB(db);
  }, [db]);

  const addCycleLog = (log: Omit<CycleLog, 'id'>) => {
    setDb(prev => ({
      ...prev,
      cycleLogs: [...prev.cycleLogs, { ...log, id: Date.now().toString() }]
    }));
  };

  const addSymptomLog = (log: Omit<SymptomLog, 'id'>) => {
    setDb(prev => ({
      ...prev,
      symptomLogs: [...prev.symptomLogs, { ...log, id: Date.now().toString() }]
    }));
  };

  const addSleepLog = (log: Omit<SleepLog, 'id'>) => {
    setDb(prev => ({
      ...prev,
      sleepLogs: [...prev.sleepLogs, { ...log, id: Date.now().toString() }]
    }));
  };

  const addMedication = (med: Omit<Medication, 'id'>) => {
    setDb(prev => ({
      ...prev,
      medications: [...prev.medications, { ...med, id: Date.now().toString() }]
    }));
  };

  const updateMedicationLog = (medId: string, date: string, status: MedicationLog['status']) => {
    setDb(prev => {
      const existingIndex = prev.medicationLogs.findIndex(l => l.medication_id === medId && l.date === date);
      if (existingIndex >= 0) {
        const newLogs = [...prev.medicationLogs];
        newLogs[existingIndex] = { ...newLogs[existingIndex], status };
        return { ...prev, medicationLogs: newLogs };
      } else {
        return {
          ...prev,
          medicationLogs: [...prev.medicationLogs, { id: Date.now().toString(), medication_id: medId, date, status }]
        };
      }
    });
  };

  const addHotFlashLog = (log: Omit<HotFlashLog, 'id'>) => {
    setDb(prev => ({
      ...prev,
      hotFlashLogs: [...prev.hotFlashLogs, { ...log, id: Date.now().toString() }]
    }));
  };

  const addTestLog = (log: Omit<TestLog, 'id'>) => {
    setDb(prev => ({
      ...prev,
      testLogs: [...prev.testLogs, { ...log, id: Date.now().toString() }]
    }));
  };

  const updateTestLog = (id: string, status: TestLog['status']) => {
    setDb(prev => ({
      ...prev,
      testLogs: prev.testLogs.map(t => t.id === id ? { ...t, status } : t)
    }));
  };

  return (
    <AppContext.Provider value={{
      ...db,
      selectedDate,
      setSelectedDate,
      addCycleLog,
      addSymptomLog,
      addSleepLog,
      addMedication,
      updateMedicationLog,
      addHotFlashLog,
      addTestLog,
      updateTestLog
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
