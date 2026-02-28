import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';
import { InsightCircle, Card, Badge, Button } from '../components/ui';
import { calculateCycleDay } from '../utils/intelligence';
import { format, isAfter, parse, parseISO } from 'date-fns';
import { CheckCircle2, XCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HomeScreen = () => {
  const { selectedDate, cycleLogs, symptomLogs, sleepLogs, medications, medicationLogs, updateMedicationLog, testLogs, updateTestLog } = useAppContext();

  // Calculate Insights
  const cycleDay = calculateCycleDay(cycleLogs, selectedDate);
  const todaysSymptoms = symptomLogs.filter(l => l.date === format(selectedDate, 'yyyy-MM-dd'));
  const todaysSleep = sleepLogs.find(l => l.date === format(selectedDate, 'yyyy-MM-dd'));

  // Medication Logic
  const [medsExpanded, setMedsExpanded] = useState(true);
  const currentTime = new Date();
  const isToday = format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Summary Insight Circles */}
      <div className="flex justify-between items-center px-2">
        <InsightCircle 
          value={cycleDay || '-'} 
          label="Cycle Day" 
          color="purple" 
        />
        <InsightCircle 
          value={todaysSymptoms.length} 
          label="Symptoms" 
          color="gray" 
        />
        <InsightCircle 
          value={todaysSleep?.hours || '-'} 
          label="Sleep (hrs)" 
          color="yellow" 
        />
      </div>

      {/* Medications & Supplements */}
      <Card className="overflow-hidden">
        <div 
          className="flex justify-between items-center cursor-pointer mb-4"
          onClick={() => setMedsExpanded(!medsExpanded)}
        >
          <h3 className="text-lg font-semibold text-gray-900">Medications & Supplements</h3>
          {medsExpanded ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
        </div>
        
        <AnimatePresence>
          {medsExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-3"
            >
              {medications.length === 0 ? (
                <p className="text-sm text-gray-500 italic text-center py-4">No medications added.</p>
              ) : (
                medications.map(med => {
                  const log = medicationLogs.find(l => l.medication_id === med.id && l.date === format(selectedDate, 'yyyy-MM-dd'));
                  let status = log?.status || 'Pending';
                  
                  // Auto-overdue logic
                  if (status === 'Pending' && isToday) {
                    const medTime = parse(med.schedule_time, 'HH:mm', new Date());
                    if (isAfter(currentTime, medTime)) {
                      status = 'Overdue';
                    }
                  }

                  return (
                    <div key={med.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{med.name}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{med.schedule_time} • {med.dosage}</span>
                          {status === 'Taken' && <Badge variant="success">Taken</Badge>}
                          {status === 'Skipped' && <Badge variant="default">Skipped</Badge>}
                          {status === 'Overdue' && <Badge variant="warning">Overdue</Badge>}
                        </div>
                      </div>
                      
                      {status !== 'Taken' && status !== 'Skipped' && (
                        <div className="flex gap-2">
                          <button 
                            onClick={() => updateMedicationLog(med.id, format(selectedDate, 'yyyy-MM-dd'), 'Taken')}
                            className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors"
                          >
                            <CheckCircle2 size={20} />
                          </button>
                          <button 
                            onClick={() => updateMedicationLog(med.id, format(selectedDate, 'yyyy-MM-dd'), 'Skipped')}
                            className="p-2 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 transition-colors"
                          >
                            <XCircle size={20} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
              <Button onClick={() => {}} variant="outline" className="w-full mt-2 text-sm py-2">
                + Add Medication
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Today's Symptoms */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Today's Symptoms</h3>
          <span className="text-xs font-medium text-purple-500 bg-purple-50 px-2 py-1 rounded-full">
            {todaysSymptoms.length} Logged
          </span>
        </div>
        
        {todaysSymptoms.length === 0 ? (
          <div className="text-center py-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-sm text-gray-500 mb-3">How are you feeling today?</p>
            <Button onClick={() => {}} variant="secondary" className="text-sm">
              Log Symptom
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {todaysSymptoms.map(sym => (
              <div key={sym.id} className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-medium border border-purple-100">
                {sym.symptom_type}
                <span className="w-4 h-4 rounded-full bg-purple-200 text-[10px] flex items-center justify-center text-purple-800">
                  {sym.severity}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Test Reminders */}
      {testLogs.filter(t => t.date.startsWith(format(selectedDate, 'yyyy-MM-dd')) && t.status === 'Pending').map(test => (
        <Card key={test.id} className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-500">
              <AlertCircle size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">It's time to take your test!</h3>
              <p className="text-sm text-gray-600 mt-1 mb-3">{test.type} scheduled for today.</p>
              <Button onClick={() => updateTestLog(test.id, 'Completed')} variant="primary" className="text-sm py-1.5 px-4 shadow-indigo-200 bg-indigo-500 hover:bg-indigo-600">
                Mark Completed
              </Button>
            </div>
          </div>
        </Card>
      ))}

    </div>
  );
};
