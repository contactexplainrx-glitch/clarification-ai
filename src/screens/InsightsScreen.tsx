import React from 'react';
import { useAppContext } from '../store/AppContext';
import { generateWeeklyInsights } from '../utils/intelligence';
import { Card, InsightCircle, Badge } from '../components/ui';
import { format, subDays } from 'date-fns';
import { Activity, Moon, Pill, Flame, CalendarHeart } from 'lucide-react';

export const InsightsScreen = () => {
  const { selectedDate, symptomLogs, sleepLogs, medications, medicationLogs, cycleLogs, hotFlashLogs } = useAppContext();

  const insights = generateWeeklyInsights(
    symptomLogs,
    sleepLogs,
    medications,
    medicationLogs,
    cycleLogs,
    hotFlashLogs,
    selectedDate
  );

  const weekStart = format(subDays(selectedDate, 7), 'MMM d');
  const weekEnd = format(selectedDate, 'MMM d');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Weekly Insights</h2>
        <p className="text-gray-500 text-sm mt-1">{weekStart} - {weekEnd}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="flex flex-col items-center justify-center p-6 text-center bg-purple-50/50 border-purple-100">
          <div className="p-3 bg-white rounded-full shadow-sm text-purple-500 mb-3">
            <Activity size={24} />
          </div>
          <span className="text-3xl font-bold text-gray-900">{insights.totalSymptoms}</span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-1">Symptoms Logged</span>
        </Card>

        <Card className="flex flex-col items-center justify-center p-6 text-center bg-yellow-50/50 border-yellow-100">
          <div className="p-3 bg-white rounded-full shadow-sm text-yellow-500 mb-3">
            <Moon size={24} />
          </div>
          <span className="text-3xl font-bold text-gray-900">{insights.avgSleep}h</span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-1">Avg Sleep</span>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500">
            <Pill size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Medication Adherence</h3>
            <p className="text-sm text-gray-500">Based on scheduled doses</p>
          </div>
        </div>
        
        <div className="flex items-end gap-4">
          <span className="text-4xl font-bold text-gray-900">{insights.adherence}%</span>
          {insights.adherence >= 80 ? (
            <Badge variant="success">Great job!</Badge>
          ) : (
            <Badge variant="warning">Needs attention</Badge>
          )}
        </div>
        
        <div className="w-full bg-gray-100 rounded-full h-2.5 mt-4">
          <div 
            className="bg-indigo-500 h-2.5 rounded-full transition-all duration-1000" 
            style={{ width: `${insights.adherence}%` }}
          ></div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-orange-50 rounded-2xl text-orange-500">
            <Flame size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Hot Flash Trend</h3>
            <p className="text-sm text-gray-500">Total this week</p>
          </div>
        </div>
        <div className="flex items-end gap-4">
          <span className="text-4xl font-bold text-gray-900">{insights.totalHotFlashes}</span>
          <span className="text-sm font-medium text-gray-500 mb-1">episodes</span>
        </div>
      </Card>

      <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-pink-100">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-white rounded-2xl shadow-sm text-pink-500">
            <CalendarHeart size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Cycle Status</h3>
            <p className="text-sm text-gray-500">Most frequent symptom</p>
          </div>
        </div>
        <div className="bg-white/60 p-4 rounded-2xl border border-white/40">
          <span className="text-lg font-medium text-gray-900">{insights.mostFrequentSymptom}</span>
          <p className="text-sm text-gray-600 mt-1">
            This was your most common symptom over the last 7 days. Ensure you're staying hydrated and resting.
          </p>
        </div>
      </Card>

    </div>
  );
};
