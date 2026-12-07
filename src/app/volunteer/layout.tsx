'use client';

import React from 'react';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard allowedRoles={['volunteer']} pageTitle="Volunteer Command Portal">
      {children}
    </RouteGuard>
  );
}
