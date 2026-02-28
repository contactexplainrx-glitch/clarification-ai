import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';
import { Card, Button } from '../components/ui';
import { format, subDays, parseISO, isAfter } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const DataScreen = () => {
  const { hotFlashLogs, cycleLogs } = useAppContext();
  const [timeframe, setTimeframe] = useState<'7d' | '4w'>('7d');

  // Prepare Hot Flash Data
  const days = timeframe === '7d' ? 7 : 28;
  const startDate = subDays(new Date(), days);
  
  const chartData = Array.from({ length: days }).map((_, i) => {
    const date = subDays(new Date(), days - 1 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const logs = hotFlashLogs.filter(l => l.date === dateStr);
    const count = logs.reduce((sum, log) => sum + log.count, 0);
    return {
      date: format(date, timeframe === '7d' ? 'EEE' : 'MMM d'),
      fullDate: dateStr,
      count
    };
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Data & Analytics</h2>
        <p className="text-gray-500 text-sm mt-1">Track your trends over time</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Hot Flash History</h3>
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setTimeframe('7d')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${timeframe === '7d' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              7 Days
            </button>
            <button 
              onClick={() => setTimeframe('4w')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${timeframe === '4w' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              4 Weeks
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9ca3af' }} 
                domain={[0, 4]} 
                ticks={[0, 1, 2, 3, 4]}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ color: '#6b7280', marginBottom: '4px' }}
                formatter={(value: number) => [`${value} episodes`, 'Count']}
              />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="#f97316" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, fill: '#ea580c', strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cycle History</h3>
        {cycleLogs.length === 0 ? (
          <p className="text-sm text-gray-500 italic text-center py-4">No cycle data logged yet.</p>
        ) : (
          <div className="space-y-4">
            {cycleLogs.map((log, i) => (
              <div key={log.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <span className="font-medium text-gray-900">Cycle {cycleLogs.length - i}</span>
                  <p className="text-xs text-gray-500 mt-1">
                    {format(parseISO(log.start_date), 'MMM d, yyyy')} - {log.end_date ? format(parseISO(log.end_date), 'MMM d, yyyy') : 'Present'}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-purple-600">
                    {log.end_date ? `${Math.round((new Date(log.end_date).getTime() - new Date(log.start_date).getTime()) / (1000 * 60 * 60 * 24))} days` : 'Active'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
