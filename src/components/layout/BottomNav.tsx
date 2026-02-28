import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Lightbulb, Plus, BarChart2, FlaskConical } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export const BottomNav = ({ onAddClick }: { onAddClick: () => void }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-purple-100 pb-safe pt-2 px-6 flex justify-between items-center z-50">
      <NavItem to="/" icon={<Home size={24} />} label="Home" />
      <NavItem to="/insights" icon={<Lightbulb size={24} />} label="Insights" />
      
      <button 
        onClick={onAddClick}
        className="w-14 h-14 bg-purple-500 hover:bg-purple-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-purple-200 transform -translate-y-4 transition-transform active:scale-95"
      >
        <Plus size={28} />
      </button>
      
      <NavItem to="/data" icon={<BarChart2 size={24} />} label="Data" />
      <NavItem to="/tests" icon={<FlaskConical size={24} />} label="Tests" />
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => cn(
        "flex flex-col items-center justify-center w-16 h-12 transition-colors",
        isActive ? "text-purple-600" : "text-gray-400 hover:text-purple-400"
      )}
    >
      {icon}
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </NavLink>
  );
};
