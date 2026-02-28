import React, { useState } from 'react';
import { TopNav } from './TopNav';
import { BottomNav } from './BottomNav';
import { QuickLogModal } from '../modals/QuickLogModal';
import { motion, AnimatePresence } from 'motion/react';

export const MobileLayout = ({ children }: { children: React.ReactNode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-24">
      <TopNav />
      <main className="px-4 py-6 max-w-md mx-auto">
        {children}
      </main>
      <BottomNav onAddClick={() => setIsModalOpen(true)} />
      
      <AnimatePresence>
        {isModalOpen && (
          <QuickLogModal onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};
