'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Bell, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications } = useApp();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {notifications.map((note, index) => (
        <div
          key={index}
          className="pointer-events-auto bg-gray-950/90 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300"
        >
          <div className="w-8 h-8 rounded-xl bg-kutir-green flex items-center justify-center text-kutir-mint flex-shrink-0">
            <Bell className="w-4 h-4 animate-bounce" />
          </div>
          <p className="text-xs font-medium text-gray-100 flex-1 leading-snug">{note}</p>
        </div>
      ))}
    </div>
  );
};
