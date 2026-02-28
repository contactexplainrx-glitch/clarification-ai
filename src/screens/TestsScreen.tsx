import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';
import { Card, Button, Badge } from '../components/ui';
import { format, parseISO } from 'date-fns';
import { FlaskConical, Plus, CheckCircle2 } from 'lucide-react';

export const TestsScreen = () => {
  const { testLogs, addTestLog } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [newTestType, setNewTestType] = useState('');
  const [newTestDate, setNewTestDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleAddTest = () => {
    if (newTestType.trim() === '') return;
    addTestLog({
      user_id: 'u1',
      type: newTestType,
      date: newTestDate,
      status: 'Pending'
    });
    setIsAdding(false);
    setNewTestType('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Test Reminders</h2>
          <p className="text-gray-500 text-sm mt-1">Manage your health tests</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="p-2 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      {isAdding && (
        <Card className="bg-purple-50/50 border-purple-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Test</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Test Type</label>
              <input 
                type="text" 
                value={newTestType}
                onChange={(e) => setNewTestType(e.target.value)}
                placeholder="e.g., Ovulation, Pregnancy, Blood Test"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reminder Date</label>
              <input 
                type="date" 
                value={newTestDate}
                onChange={(e) => setNewTestDate(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={() => setIsAdding(false)} variant="outline" className="flex-1">Cancel</Button>
              <Button onClick={handleAddTest} variant="primary" className="flex-1">Save Test</Button>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {testLogs.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <FlaskConical size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No tests scheduled.</p>
            <p className="text-sm text-gray-400 mt-1">Tap the + button to add one.</p>
          </div>
        ) : (
          testLogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(test => (
            <Card key={test.id} className={test.status === 'Completed' ? 'opacity-70' : ''}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${test.status === 'Completed' ? 'bg-gray-100 text-gray-500' : 'bg-indigo-50 text-indigo-500'}`}>
                    <FlaskConical size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{test.type}</h3>
                    <p className="text-sm text-gray-500 mt-1">{format(parseISO(test.date), 'EEEE, MMM d, yyyy')}</p>
                  </div>
                </div>
                <div>
                  {test.status === 'Completed' ? (
                    <Badge variant="success">Completed</Badge>
                  ) : (
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium hover:bg-indigo-200 transition-colors">
                      <CheckCircle2 size={16} /> Mark Done
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
