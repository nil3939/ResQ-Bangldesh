'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';
import { ShieldAlert, Lock, UserCheck, Home, LogIn, UserPlus, LogOut, Shield } from 'lucide-react';

interface RouteGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
  pageTitle?: string;
}

export const RouteGuard: React.FC<RouteGuardProps> = ({ allowedRoles, children, pageTitle }) => {
  const { currentUser, isAuthenticated, authLoaded, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  const encodedRedirect = encodeURIComponent(pathname || '/');

  // 0. Waiting for JWT session verification
  if (!authLoaded) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#FAF8F4]">
        <div className="flex flex-col items-center gap-3 text-[#636E66]">
          <div className="w-9 h-9 rounded-full border-3 border-[#E8EFE7] border-t-[#527563] animate-spin" />
          <p className="text-xs font-semibold tracking-wide uppercase">Verifying Portal Authentication...</p>
        </div>
      </div>
    );
  }

  // 1. Not Authenticated — ALL portals (Citizen, Volunteer, Admin) are strictly LOCKED
  if (!isAuthenticated || !currentUser) {
    let roleHint = 'Citizen, Volunteer, or Admin';
    if (allowedRoles.length === 1) {
      if (allowedRoles[0] === 'citizen') roleHint = 'Citizen';
      else if (allowedRoles[0] === 'volunteer') roleHint = 'Volunteer';
      else if (allowedRoles[0] === 'admin') roleHint = 'Admin';
    }

    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#FAF8F4]">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-[#E9E6DE] shadow-elevated text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FBF3E4] border border-[#EBD5B0] text-[#B87D29] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#F4F1EA] text-[#24352F] border border-[#E9E6DE] text-[11px] font-semibold px-3 py-1 rounded-lg uppercase tracking-wider">
              <Lock className="w-3 h-3 text-[#668B78]" />
              <span>Portal Locked &bull; {roleHint} Access</span>
            </div>
            <h2 className="text-2xl font-bold text-[#24352F] tracking-tight">Authentication Required</h2>
            <p className="text-xs sm:text-sm text-[#636E66] leading-relaxed">
              {pageTitle || 'This portal'} is locked for unauthenticated visitors. Please sign in with your{' '}
              <strong className="text-[#24352F]">{roleHint}</strong> account or create a new account first.
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <Link
              href={`/auth?mode=signin&redirect=${encodedRedirect}`}
              className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In to Unlock Portal</span>
            </Link>

            <Link
              href={`/auth?mode=signup&role=${allowedRoles[0] || 'citizen'}&redirect=${encodedRedirect}`}
              className="w-full bg-[#E8EFE7] hover:bg-[#DCE7DA] text-[#24352F] border border-[#D4E0D2] font-semibold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4 text-[#527563]" />
              <span>Sign Up as {roleHint}</span>
            </Link>

            <Link
              href="/"
              className="block pt-2 text-xs font-medium text-[#778078] hover:text-[#24352F] transition-colors"
            >
              Return to Public Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Role Not Allowed — Strict Role Isolation (Citizen != Volunteer != Admin)
  if (!allowedRoles.includes(currentUser.role)) {
    const isCitizen = currentUser.role === 'citizen';
    const isVolunteer = currentUser.role === 'volunteer';
    const isAdmin = currentUser.role === 'admin';

    let requiredRoleLabel = 'Authorized Role';
    let targetRoleParam: UserRole = 'citizen';
    if (allowedRoles.includes('admin')) {
      requiredRoleLabel = 'Admin';
      targetRoleParam = 'admin';
    } else if (allowedRoles.includes('volunteer')) {
      requiredRoleLabel = 'Volunteer';
      targetRoleParam = 'volunteer';
    } else if (allowedRoles.includes('citizen')) {
      requiredRoleLabel = 'Citizen';
      targetRoleParam = 'citizen';
    }

    const handleSwitchAccount = () => {
      logout();
      router.push(`/auth?mode=signin&role=${targetRoleParam}&redirect=${encodedRedirect}`);
    };

    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#FAF8F4]">
        <div className="max-w-lg w-full bg-white rounded-2xl p-8 border border-[#F2C6C3] shadow-elevated text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FCECEB] border border-[#F2C6C3] text-[#D85B52] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#FCECEB] text-[#B8433B] text-[11px] font-semibold px-3 py-1 rounded-lg uppercase tracking-wide">
              <Lock className="w-3 h-3" />
              <span>Access Locked &bull; {requiredRoleLabel} Authentication Required</span>
            </div>
            <h2 className="text-2xl font-bold text-[#24352F] tracking-tight">Restricted Portal Access</h2>
            <p className="text-xs sm:text-sm text-[#636E66] leading-relaxed">
              You are currently signed in as a{' '}
              <strong className="text-[#527563] font-semibold uppercase">{currentUser.role}</strong> ({currentUser.name}).{' '}
              A <strong className="uppercase text-[#24352F]">{currentUser.role}</strong> account cannot enter the{' '}
              <strong className="text-[#24352F]">{requiredRoleLabel} Portal</strong> without proper {requiredRoleLabel} authentication.
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            {isCitizen && (
              <Link
                href="/citizen"
                className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span>Go to My Citizen Dashboard</span>
              </Link>
            )}

            {isVolunteer && (
              <Link
                href="/volunteer"
                className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Go to My Volunteer Command Portal</span>
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/admin"
                className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Shield className="w-4 h-4" />
                <span>Go to My Admin Command Center</span>
              </Link>
            )}

            <button
              type="button"
              onClick={handleSwitchAccount}
              className="w-full bg-[#F4F1EA] hover:bg-[#E9E6DE] text-[#24352F] border border-[#E9E6DE] font-semibold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4 text-[#D85B52]" />
              <span>Sign Out &amp; Sign In with {requiredRoleLabel} Account</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authorized
  return <>{children}</>;
};
