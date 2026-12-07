'use client';

import React from 'react';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard allowedRoles={['admin']} pageTitle="National Emergency Admin Command">
      {children}
    </RouteGuard>
  );
}
