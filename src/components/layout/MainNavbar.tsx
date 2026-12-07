'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  LifeBuoy,
  Compass,
  Heart,
  Droplet,
  Bell,
  Menu,
  X,
  AlertCircle,
  Building2,
  BookOpen,
  UserCheck,
  PhoneCall,
  Hammer,
  Map,
  Users,
  Shield,
  Radio,
  Lock
} from 'lucide-react';

export const MainNavbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, alerts, notifications, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Top navbar strictly displays: Dashboard, Blood Bank, Donate
  const getPrimaryNavLinks = () => {
    let dashboardHref = '/citizen';
    if (!currentUser) dashboardHref = '/auth';
    else if (currentUser.role === 'volunteer') dashboardHref = '/volunteer';
    else if (currentUser.role === 'admin') dashboardHref = '/admin';

    return [
      { label: 'Dashboard', href: dashboardHref, icon: Compass },
      { label: 'Blood Bank', href: '/blood', icon: Droplet },
      { label: 'Donate', href: '/donate', icon: Heart },
    ];
  };

  // Full feature links for Mobile Drawer and User Menu dropdown
  const getSecondaryLinks = () => {
    return [
      { label: 'Disaster Guidelines', href: '/guidelines', icon: BookOpen },
      { label: 'Shelters & Resources', href: '/citizen/shelters', icon: Building2 },
      { label: 'Safety & Missing Board', href: '/citizen/safety', icon: UserCheck },
      { label: 'Recovery & Rebuild', href: '/citizen/recovery', icon: Hammer },
      { label: 'Emergency Contacts', href: '/citizen/contacts', icon: PhoneCall },
      { label: 'Incident Report (AI / SMS)', href: '/citizen/community', icon: Radio },
      { label: 'Live GIS Relief Map', href: '/citizen/map', icon: Map },
    ];
  };

  const primaryLinks = getPrimaryNavLinks();
  const secondaryLinks = getSecondaryLinks();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo - KutirMart Style */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-kutir-green flex items-center justify-center text-white text-xl shadow-md group-hover:scale-105 transition">
            <LifeBuoy className="w-6 h-6 text-kutir-mint animate-spin-slow" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-kutir-charcoal block leading-none">
              RESQ <span className="text-kutir-green font-bold">BANGLADESH</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block mt-1">
              National Disaster Management Platform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links: Strictly Dashboard, Blood Bank, Donate */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-semibold text-kutir-charcoal">
          {primaryLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.label === 'Dashboard' && (
                pathname === '/citizen' ||
                pathname === '/volunteer' ||
                pathname === '/admin' ||
                pathname === '/citizen/request' ||
                pathname === '/citizen/track'
              )) ||
              (link.href === '/blood' && (pathname === '/blood' || pathname === '/citizen/blood')) ||
              (link.href === '/donate' && pathname === '/donate');

            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition font-bold ${
                  isActive
                    ? 'bg-kutir-mint/60 text-kutir-green shadow-xs border border-kutir-mint'
                    : 'text-gray-700 hover:text-kutir-green hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-kutir-green' : 'text-gray-400'}`} />
                <span>{link.label}</span>
                {link.label === 'Dashboard' && !currentUser && (
                  <Lock className="w-3 h-3 text-amber-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: SOS Button, Notification Bell & User Profile / Login */}
        <div className="flex items-center gap-3">
          {/* Urgent Emergency SOS Button */}
          <Link
            href="/citizen/request"
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white px-4 py-2.5 rounded-2xl font-extrabold text-xs tracking-wide shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
            <span>EMERGENCY SOS</span>
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-700 transition"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {(alerts.length > 0 || notifications.length > 0) && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {alerts.length + notifications.length}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-3">
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Emergency Broadcasts ({alerts.length})
                  </h4>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {alerts.length === 0 ? (
                    <p className="text-xs text-gray-500 py-3 text-center">No active evacuation broadcasts.</p>
                  ) : (
                    alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="p-2.5 rounded-xl bg-red-50 border border-red-100 text-xs text-gray-800"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-red-700 mb-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{alert.title}</span>
                        </div>
                        <p className="text-[11px] text-gray-700 line-clamp-2">{alert.message}</p>
                        <div className="mt-1 flex items-center justify-between text-[10px] text-gray-500">
                          <span>Target: {alert.targetDistricts.join(', ')}</span>
                          <span className="text-red-600 font-semibold">{alert.severity}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Card / Auth Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 pl-2 border-l border-gray-200 hover:opacity-90 transition"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-xl object-cover border-2 border-kutir-mint"
                />
                <div className="text-left leading-tight hidden lg:block">
                  <span className="text-xs font-bold text-gray-800 block truncate max-w-[120px]">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-kutir-green block">
                    {currentUser.role} &bull; {currentUser.district}
                  </span>
                </div>
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-xs font-bold text-gray-800">{currentUser.name}</p>
                    <p className="text-[10px] text-gray-500 truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-kutir-mint text-kutir-green text-[10px] font-bold uppercase">
                      Role: {currentUser.role}
                    </span>
                  </div>

                  <div className="py-1">
                    <Link
                      href={currentUser.role === 'admin' ? '/admin' : currentUser.role === 'volunteer' ? '/volunteer' : '/citizen'}
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-gray-700 font-bold hover:bg-gray-50 rounded-xl"
                    >
                      Go to Dashboard
                    </Link>
                    <Link
                      href="/blood"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Blood Bank
                    </Link>
                    <Link
                      href="/donate"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Donate Relief &amp; Ledger
                    </Link>

                    {currentUser.role === 'citizen' && (
                      <>
                        <div className="my-1 border-t border-gray-100" />
                        <p className="px-3 py-1 text-[10px] uppercase font-bold text-gray-400">Citizen Services</p>

                        <Link
                          href="/guidelines"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-xl"
                        >
                          Preparedness Guidelines
                        </Link>
                        <Link
                          href="/citizen/shelters"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-xl"
                        >
                          Shelters &amp; Resources
                        </Link>
                        <Link
                          href="/citizen/safety"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-xl"
                        >
                          Safety &amp; Missing Board
                        </Link>
                        <Link
                          href="/citizen/recovery"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-xl"
                        >
                          Recovery &amp; Rebuild Demands
                        </Link>
                        <Link
                          href="/citizen/contacts"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-xl"
                        >
                          Emergency Contacts
                        </Link>
                      </>
                    )}
                  </div>

                  <div className="pt-1 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                        router.push('/auth');
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-red-600 font-bold hover:bg-red-50 rounded-xl transition"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-1.5 bg-kutir-green hover:bg-kutir-greenLight text-white px-4 py-2.5 rounded-2xl font-bold text-xs shadow-sm transition"
            >
              <span>Sign In / Join</span>
            </Link>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-2 animate-in fade-in slide-in-from-top-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase px-3 pt-2">Main Navigation</p>
          {primaryLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold transition ${
                  isActive
                    ? 'bg-kutir-mint text-kutir-green'
                    : 'text-gray-800 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <p className="text-[10px] font-bold text-gray-400 uppercase px-3 pt-3 border-t border-gray-100">
            Citizen Services
          </p>
          {secondaryLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-kutir-mint text-kutir-green font-bold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
