import React from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Bell, Settings } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { useAppContext } from '../../store/AppContext';

export const TopNav = () => {
  const { selectedDate, setSelectedDate } = useAppContext();

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-purple-50">
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setSelectedDate(addDays(selectedDate, -1))}
          className="p-2 text-gray-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50"
        >
          <ChevronLeft size={20} />
        </button>
        
        <div className="flex flex-col items-center min-w-[120px]">
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
            {format(selectedDate, 'MMM yyyy')}
          </span>
          <span className="text-lg font-bold text-gray-900">
            {format(selectedDate, 'EEEE, d')}
          </span>
        </div>

        <button 
          onClick={() => setSelectedDate(addDays(selectedDate, 1))}
          className="p-2 text-gray-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50">
          <CalendarIcon size={20} />
        </button>
        <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50 relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50">
          <Settings size={20} />
        </button>
      </div>
    </div>
  );
};
