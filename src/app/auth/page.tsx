'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  LifeBuoy,
  Shield,
  UserCheck,
  Users,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { UserRole } from '@/types';

export default function AuthPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xs text-gray-500">
          Loading ResQ Authentication Portal...
        </div>
      }
    >
      <AuthContent />
    </React.Suspense>
  );
}

function isRedirectAllowedForRole(redirect: string | null, role: UserRole): boolean {
  if (!redirect || !redirect.startsWith('/')) return false;
  if (role === 'citizen') return redirect.startsWith('/citizen');
  if (role === 'volunteer') return redirect.startsWith('/volunteer');
  if (role === 'admin') return redirect.startsWith('/admin');
  return false;
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'signin';
  const roleParam = searchParams.get('role');
  const initialRole: UserRole =
    roleParam === 'volunteer' || roleParam === 'admin' || roleParam === 'citizen'
      ? roleParam
      : 'citizen';
  const redirectTarget = searchParams.get('redirect');

  const { currentUser, isAuthenticated, login, logout } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sign In Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign Up Form State
  const [signupRole, setSignupRole] = useState<UserRole>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [district, setDistrict] = useState('Feni');
  const [address, setAddress] = useState('');
  const [adminDepartment, setAdminDepartment] = useState('National Disaster Operations Center (NDOC)');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['First Aid Responder']);
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');

  const VOLUNTEER_SKILL_OPTIONS = [
    'Boat Pilot / Speedboat',
    'Swiftwater Rescue',
    'Emergency Doctor / Medic',
    'First Aid Responder',
    'Drone Survey & Mapping',
    'Heavy Vehicle / Logistics',
    'Mental Health Support',
  ];

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid credentials');

      login(data.user, data.token);
      const destination = isRedirectAllowedForRole(redirectTarget, data.user.role)
        ? redirectTarget!
        : data.redirectUrl;
      router.push(destination);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter your password.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        action: 'register',
        name,
        email,
        phone,
        password,
        role: signupRole,
        district,
        address: signupRole === 'admin' ? `${adminDepartment}, ${district}` : address,
        skills: signupRole === 'volunteer' ? selectedSkills : undefined,
        emergencyContact: emergencyContactName
          ? { name: emergencyContactName, phone: emergencyContactPhone, relation: 'Family' }
          : undefined,
      };

      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      login(data.user, data.token);
      const destination = isRedirectAllowedForRole(redirectTarget, data.user.role)
        ? redirectTarget!
        : data.redirectUrl;
      router.push(destination);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roleDisplayName =
    signupRole === 'admin' ? 'Admin' : signupRole === 'volunteer' ? 'Volunteer' : 'Citizen';

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl space-y-7">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-kutir-green flex items-center justify-center text-white text-xl shadow-md">
              <LifeBuoy className="w-7 h-7 text-kutir-mint" />
            </div>
            <span className="text-2xl font-black tracking-tight text-kutir-charcoal">
              RESQ <span className="text-kutir-green">BANGLADESH</span>
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-slate-500">
            Secure Role-Based Authentication for Citizen, Volunteer &amp; Admin Portals
          </p>
        </div>

        {/* Currently Signed-In Banner */}
        {isAuthenticated && currentUser && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-emerald-950">
                  Signed in as {currentUser.name} ({currentUser.role.toUpperCase()})
                </p>
                <p className="text-emerald-700 text-[11px]">{currentUser.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={
                  currentUser.role === 'admin'
                    ? '/admin'
                    : currentUser.role === 'volunteer'
                    ? '/volunteer'
                    : '/citizen'
                }
                className="px-3 py-1.5 bg-kutir-green text-white text-[11px] font-bold rounded-xl hover:bg-kutir-greenLight transition"
              >
                My Portal
              </Link>
              <button
                type="button"
                onClick={logout}
                className="px-3 py-1.5 bg-white border border-rose-200 text-rose-600 text-[11px] font-bold rounded-xl hover:bg-rose-50 transition flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Switcher: Sign In vs Sign Up */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition ${
              mode === 'signin'
                ? 'bg-white text-kutir-green shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign In to Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition ${
              mode === 'signup'
                ? 'bg-white text-kutir-green shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Create New Account (Sign Up)
          </button>
        </div>

        {/* Error Alert Box */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3.5 rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ================= MODE: SIGN IN ================= */}
        {mode === 'signin' && (
          <div className="space-y-5">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In & Unlock My Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-center space-y-2">
              <p className="text-xs text-slate-600">
                First time visiting ResQ Bangladesh?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className="font-bold text-kutir-green hover:underline"
                >
                  Sign Up as Citizen, Volunteer, or Admin
                </button>
              </p>
              <p className="text-[11px] text-slate-400">
                Your account unlocks only your registered role portal. Strict role separation is enforced.
              </p>
            </div>
          </div>
        )}

        {/* ================= MODE: SIGN UP / REGISTER ================= */}
        {mode === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Choose Role: Citizen, Volunteer, or Admin */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Select Your Registration Role
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSignupRole('citizen')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1.5 ${
                    signupRole === 'citizen'
                      ? 'bg-emerald-50 border-kutir-green text-kutir-green font-bold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <UserCheck className="w-5 h-5" />
                  <span className="text-xs font-bold">Citizen</span>
                  <span className="text-[10px] text-slate-500 leading-tight">SOS, shelters &amp; relief</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSignupRole('volunteer')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1.5 ${
                    signupRole === 'volunteer'
                      ? 'bg-amber-50 border-amber-500 text-amber-800 font-bold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Users className="w-5 h-5" />
                  <span className="text-xs font-bold">Volunteer</span>
                  <span className="text-[10px] text-slate-500 leading-tight">Field rescue &amp; ops</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSignupRole('admin')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1.5 ${
                    signupRole === 'admin'
                      ? 'bg-slate-900 border-slate-900 text-amber-400 font-bold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Shield className="w-5 h-5" />
                  <span className="text-xs font-bold">Admin</span>
                  <span
                    className={`text-[10px] leading-tight ${
                      signupRole === 'admin' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    Command &amp; control
                  </span>
                </button>
              </div>
            </div>

            {/* Full Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mahfuzur Rahman"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1711-000000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                required
              />
            </div>

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password (min 6 chars)</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create secure password"
                  minLength={6}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  minLength={6}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>
            </div>

            {/* District & Address / Department */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                >
                  {[
                    'Feni',
                    'Noakhali',
                    'Sylhet',
                    'Sunamganj',
                    'Chittagong',
                    'Kurigram',
                    'Dhaka',
                    'Comilla',
                  ].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {signupRole === 'admin' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Agency / Command Department
                  </label>
                  <input
                    type="text"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    placeholder="e.g. NDOC / District Control Room"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                    required
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Village / Ward / Area
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Ward 4, Fulgazi Upazila"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                    required
                  />
                </div>
              )}
            </div>

            {/* Volunteer Skills Selection */}
            {signupRole === 'volunteer' && (
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-2">
                <span className="text-xs font-bold text-amber-950 block">
                  Select Your Rescue &amp; Relief Skills:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {VOLUNTEER_SKILL_OPTIONS.map((sk) => {
                    const active = selectedSkills.includes(sk);
                    return (
                      <button
                        type="button"
                        key={sk}
                        onClick={() => toggleSkill(sk)}
                        className={`text-[11px] px-2.5 py-1 rounded-xl font-semibold border transition ${
                          active
                            ? 'bg-slate-900 text-amber-400 border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {active ? '+ ' : ''}
                        {sk}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Emergency Contact (Citizen & Volunteer) */}
            {signupRole !== 'admin' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Emergency Contact Name
                  </label>
                  <input
                    type="text"
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    placeholder="Relative / Guardian Name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Emergency Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={emergencyContactPhone}
                    onChange={(e) => setEmergencyContactPhone(e.target.value)}
                    placeholder="+880 1800-000000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              <span>
                {loading ? 'Creating Account...' : `Complete Sign Up as ${roleDisplayName}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
