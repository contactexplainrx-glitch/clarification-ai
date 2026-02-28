import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={cn("bg-white rounded-3xl p-6 shadow-sm border border-purple-50", className)}>
      {children}
    </div>
  );
};

export const InsightCircle = ({ 
  value, 
  label, 
  color = 'purple' 
}: { 
  value: string | number, 
  label: string, 
  color?: 'purple' | 'yellow' | 'gray' 
}) => {
  const colorMap = {
    purple: 'border-purple-200 text-purple-600 bg-purple-50/50',
    yellow: 'border-yellow-300 text-yellow-600 bg-yellow-50/50',
    gray: 'border-gray-200 text-gray-500 bg-gray-50/50',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className={cn(
        "w-20 h-20 rounded-full border-4 flex items-center justify-center shadow-sm",
        colorMap[color]
      )}>
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</span>
    </div>
  );
};

export const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'error' }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-600',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold", variants[variant])}>
      {children}
    </span>
  );
};

export const Button = ({ children, onClick, variant = 'primary', className }: { children: React.ReactNode, onClick: () => void, variant?: 'primary' | 'secondary' | 'outline', className?: string }) => {
  const variants = {
    primary: 'bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-200',
    secondary: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
    outline: 'border-2 border-purple-200 text-purple-600 hover:bg-purple-50',
  };

  return (
    <button 
      onClick={onClick}
      className={cn("px-4 py-2 rounded-xl font-medium transition-all active:scale-95", variants[variant], className)}
    >
      {children}
    </button>
  );
};
