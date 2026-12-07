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
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#FAF8F4]">
      <div className="max-w-xl w-full bg-white rounded-2xl p-7 sm:p-10 border border-[#E9E6DE] shadow-elevated space-y-7">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-xl bg-[#527563] flex items-center justify-center text-white shadow-sm">
              <LifeBuoy className="w-6 h-6 text-[#EDF4EF]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#24352F]">
              ResQ <span className="text-[#527563]">Bangladesh</span>
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-[#636E66]">
            Secure Role-Based Authentication for Citizen, Volunteer &amp; Admin Portals
          </p>
        </div>

        {/* Currently Signed-In Banner */}
        {isAuthenticated && currentUser && (
          <div className="bg-[#EDF4EF] border border-[#D4E0D2] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#527563] flex-shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-[#24352F]">
                  Signed in as {currentUser.name} ({currentUser.role.toUpperCase()})
                </p>
                <p className="text-[#636E66] text-[11px]">{currentUser.email}</p>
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
                className="px-3 py-1.5 bg-[#527563] text-white text-[11px] font-semibold rounded-lg hover:bg-[#436152] transition-colors"
              >
                My Portal
              </Link>
              <button
                type="button"
                onClick={logout}
                className="px-3 py-1.5 bg-white border border-[#F2C6C3] text-[#D85B52] text-[11px] font-semibold rounded-lg hover:bg-[#FCECEB] transition-colors flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Switcher: Sign In vs Sign Up */}
        <div className="flex bg-[#F4F1EA] p-1 rounded-xl border border-[#E9E6DE] text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-lg transition-colors ${
              mode === 'signin'
                ? 'bg-white text-[#24352F] shadow-xs border border-[#E9E6DE]'
                : 'text-[#636E66] hover:text-[#24352F]'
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
            className={`flex-1 py-2.5 rounded-lg transition-colors ${
              mode === 'signup'
                ? 'bg-white text-[#24352F] shadow-xs border border-[#E9E6DE]'
                : 'text-[#636E66] hover:text-[#24352F]'
            }`}
          >
            Create New Account (Sign Up)
          </button>
        </div>

        {/* Error Alert Box */}
        {error && (
          <div className="bg-[#FCECEB] border border-[#F2C6C3] text-[#B8433B] text-xs p-3.5 rounded-xl flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-[#D85B52]" />
            <span>{error}</span>
          </div>
        )}

        {/* ================= MODE: SIGN IN ================= */}
        {mode === 'signin' && (
          <div className="space-y-5">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#778078]" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#24352F] placeholder:text-[#778078] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#778078]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl pl-10 pr-10 py-2.5 text-xs text-[#24352F] placeholder:text-[#778078] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#778078] hover:text-[#24352F]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In & Unlock My Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-[#E9E6DE] text-center space-y-2">
              <p className="text-xs text-[#636E66]">
                First time visiting ResQ Bangladesh?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className="font-semibold text-[#527563] hover:underline"
                >
                  Sign Up as Citizen, Volunteer, or Admin
                </button>
              </p>
              <p className="text-[11px] text-[#778078]">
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
              <label className="block text-xs font-semibold text-[#24352F] mb-2">
                Select Your Registration Role
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSignupRole('citizen')}
                  className={`p-3 rounded-xl border text-center transition-colors flex flex-col items-center gap-1.5 ${
                    signupRole === 'citizen'
                      ? 'bg-[#E8EFE7] border-[#527563] text-[#24352F] font-semibold'
                      : 'bg-[#FAF8F4] border-[#E9E6DE] text-[#636E66] hover:bg-[#F4F1EA]'
                  }`}
                >
                  <UserCheck className="w-5 h-5 text-[#527563]" />
                  <span className="text-xs font-semibold">Citizen</span>
                  <span className="text-[10px] text-[#778078] leading-tight">SOS, shelters &amp; relief</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSignupRole('volunteer')}
                  className={`p-3 rounded-xl border text-center transition-colors flex flex-col items-center gap-1.5 ${
                    signupRole === 'volunteer'
                      ? 'bg-[#FBF3E4] border-[#D69A45] text-[#24352F] font-semibold'
                      : 'bg-[#FAF8F4] border-[#E9E6DE] text-[#636E66] hover:bg-[#F4F1EA]'
                  }`}
                >
                  <Users className="w-5 h-5 text-[#B87D29]" />
                  <span className="text-xs font-semibold">Volunteer</span>
                  <span className="text-[10px] text-[#778078] leading-tight">Field rescue &amp; ops</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSignupRole('admin')}
                  className={`p-3 rounded-xl border text-center transition-colors flex flex-col items-center gap-1.5 ${
                    signupRole === 'admin'
                      ? 'bg-[#F3EBDD] border-[#527563] text-[#24352F] font-semibold'
                      : 'bg-[#FAF8F4] border-[#E9E6DE] text-[#636E66] hover:bg-[#F4F1EA]'
                  }`}
                >
                  <Shield className="w-5 h-5 text-[#24352F]" />
                  <span className="text-xs font-semibold">Admin</span>
                  <span className="text-[10px] text-[#778078] leading-tight">Command &amp; control</span>
                </button>
              </div>
            </div>

            {/* Full Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mahfuzur Rahman"
                  className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1711-000000"
                  className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-[#24352F] mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                required
              />
            </div>

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1">Password (min 6 chars)</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create secure password"
                  minLength={6}
                  className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  minLength={6}
                  className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                  required
                />
              </div>
            </div>

            {/* District & Address / Department */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#24352F] mb-1">District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs font-medium text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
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
                  <label className="block text-xs font-semibold text-[#24352F] mb-1">
                    Agency / Command Department
                  </label>
                  <input
                    type="text"
                    value={adminDepartment}
                    onChange={(e) => setAdminDepartment(e.target.value)}
                    placeholder="e.g. NDOC / District Control Room"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                    required
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-[#24352F] mb-1">
                    Village / Ward / Area
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Ward 4, Fulgazi Upazila"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-[#668B78]/15"
                    required
                  />
                </div>
              )}
            </div>

            {/* Volunteer Skills Selection */}
            {signupRole === 'volunteer' && (
              <div className="p-4 bg-[#FBF3E4]/60 rounded-xl border border-[#EBD5B0] space-y-2">
                <span className="text-xs font-semibold text-[#24352F] block">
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
                        className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold border transition-colors ${
                          active
                            ? 'bg-[#527563] text-white border-[#527563]'
                            : 'bg-white text-[#636E66] border-[#E9E6DE] hover:bg-[#FAF8F4]'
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
                  <label className="block text-[11px] font-semibold text-[#636E66] mb-1">
                    Emergency Contact Name
                  </label>
                  <input
                    type="text"
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    placeholder="Relative / Guardian Name"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#636E66] mb-1">
                    Emergency Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={emergencyContactPhone}
                    onChange={(e) => setEmergencyContactPhone(e.target.value)}
                    placeholder="+880 1800-000000"
                    className="w-full bg-[#FAF8F4] focus:bg-white border border-[#E9E6DE] focus:border-[#668B78] rounded-xl px-3 py-2 text-xs text-[#24352F]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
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
