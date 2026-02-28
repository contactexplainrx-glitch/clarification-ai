import React from 'react';
import { motion } from 'motion/react';
import { X, Activity, Moon, Droplets, Flame } from 'lucide-react';

export const QuickLogModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-md bg-white rounded-t-3xl p-6 shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold text-gray-900 mb-6 px-2">Quick Log</h2>

        <div className="grid grid-cols-2 gap-4">
          <LogOption 
            icon={<Activity size={24} className="text-purple-500" />} 
            label="Log Symptom" 
            bgColor="bg-purple-50" 
            onClick={() => { console.log('Log Symptom'); onClose(); }}
          />
          <LogOption 
            icon={<Moon size={24} className="text-yellow-500" />} 
            label="Log Sleep" 
            bgColor="bg-yellow-50" 
            onClick={() => { console.log('Log Sleep'); onClose(); }}
          />
          <LogOption 
            icon={<Droplets size={24} className="text-red-400" />} 
            label="Log Period" 
            bgColor="bg-red-50" 
            onClick={() => { console.log('Log Period'); onClose(); }}
          />
          <LogOption 
            icon={<Flame size={24} className="text-orange-500" />} 
            label="Log Hot Flash" 
            bgColor="bg-orange-50" 
            onClick={() => { console.log('Log Hot Flash'); onClose(); }}
          />
        </div>
      </motion.div>
    </div>
  );
};

const LogOption = ({ icon, label, bgColor, onClick }: { icon: React.ReactNode, label: string, bgColor: string, onClick: () => void }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-6 rounded-2xl ${bgColor} hover:opacity-80 transition-opacity border border-black/5`}
    >
      <div className="mb-3 p-3 bg-white rounded-full shadow-sm">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </button>
  );
};
