'use client';

import React from 'react';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard allowedRoles={['citizen']} pageTitle="Citizen Emergency Portal">
      {children}
    </RouteGuard>
  );
}
