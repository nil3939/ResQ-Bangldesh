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
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-kutir-green animate-spin" />
          <p className="text-xs font-bold tracking-wide uppercase">Verifying Portal Authentication...</p>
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
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-slate-900 text-amber-400 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <Lock className="w-3 h-3" />
              <span>Portal Locked &bull; {roleHint} Access</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">Authentication Required</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {pageTitle || 'This portal'} is locked for unauthenticated visitors. Please sign in with your{' '}
              <strong className="text-slate-900">{roleHint}</strong> account or create a new account first.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <Link
              href={`/auth?mode=signin&redirect=${encodedRedirect}`}
              className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In to Unlock Portal</span>
            </Link>

            <Link
              href={`/auth?mode=signup&role=${allowedRoles[0] || 'citizen'}&redirect=${encodedRedirect}`}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-sm transition flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up as {roleHint}</span>
            </Link>

            <Link
              href="/"
              className="block pt-1 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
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
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-slate-50">
        <div className="max-w-lg w-full bg-white rounded-3xl p-8 border border-rose-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase">
              <Lock className="w-3 h-3" />
              <span>Access Locked &bull; {requiredRoleLabel} Authentication Required</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">Restricted Portal Access</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              You are currently signed in as a{' '}
              <strong className="text-kutir-green font-bold uppercase">{currentUser.role}</strong> ({currentUser.name}).{' '}
              A <strong className="uppercase">{currentUser.role}</strong> account cannot enter the{' '}
              <strong>{requiredRoleLabel} Portal</strong> without proper {requiredRoleLabel} authentication.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            {isCitizen && (
              <Link
                href="/citizen"
                className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span>Go to My Citizen Dashboard</span>
              </Link>
            )}

            {isVolunteer && (
              <Link
                href="/volunteer"
                className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Go to My Volunteer Command Portal</span>
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/admin"
                className="w-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Shield className="w-4 h-4" />
                <span>Go to My Admin Command Center</span>
              </Link>
            )}

            <button
              type="button"
              onClick={handleSwitchAccount}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 rounded-2xl transition flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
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
