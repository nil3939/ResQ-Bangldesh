'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Bell } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications } = useApp();

  if (notifications.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {notifications.map((note, index) => (
        <div
          key={index}
          className="pointer-events-auto bg-white text-[#24352F] px-4 py-3.5 rounded-2xl shadow-elevated border border-[#E9E6DE] flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-xl bg-[#E8EFE7] border border-[#D4E0D2] flex items-center justify-center text-[#527563] flex-shrink-0">
            <Bell className="w-4 h-4" />
          </div>
          <p className="text-xs font-medium text-[#24352F] flex-1 leading-snug">{note}</p>
        </div>
      ))}
    </div>
  );
};
