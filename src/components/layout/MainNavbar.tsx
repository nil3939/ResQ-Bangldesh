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
  Radio,
  Lock,
  ChevronDown,
  LogOut,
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
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E9E6DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#527563] flex items-center justify-center text-white shadow-sm group-hover:bg-[#436152] transition-colors">
            <LifeBuoy className="w-5 h-5 text-[#EDF4EF]" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#24352F] block leading-none">
              ResQ <span className="text-[#527563]">Bangladesh</span>
            </span>
            <span className="text-[11px] text-[#778078] font-medium block mt-0.5">
              Humanitarian Disaster Coordination
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links: Dashboard, Blood Bank, Donate */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1.5 text-sm">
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
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-colors font-semibold text-sm ${
                  isActive
                    ? 'bg-[#E8EFE7] text-[#24352F] border border-[#D4E0D2]'
                    : 'text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#527563]' : 'text-[#778078]'}`} />
                <span>{link.label}</span>
                {link.label === 'Dashboard' && !currentUser && (
                  <Lock className="w-3 h-3 text-[#D69A45]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: SOS Button, Notification Bell & User Profile / Login */}
        <div className="flex items-center gap-2.5">
          {/* Urgent Emergency SOS Button */}
          <Link
            href="/citizen/request"
            className="flex items-center gap-2 bg-[#D85B52] hover:bg-[#C24A41] text-white px-3.5 sm:px-4 py-2 rounded-xl font-semibold text-xs tracking-wide shadow-sm transition-all active:scale-[0.98]"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
            <span>Emergency SOS</span>
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative p-2.5 rounded-xl bg-white hover:bg-[#F4F1EA] text-[#24352F] border border-[#E9E6DE] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#636E66]" />
              {(alerts.length > 0 || notifications.length > 0) && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#D85B52] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#FAF8F4]">
                  {alerts.length + notifications.length}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2.5 w-80 sm:w-96 bg-white rounded-2xl shadow-elevated border border-[#E9E6DE] p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-[#E9E6DE] mb-3">
                  <h4 className="text-xs font-semibold text-[#24352F] uppercase tracking-wider">
                    Emergency Broadcasts ({alerts.length})
                  </h4>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="p-1 rounded-lg text-[#778078] hover:text-[#24352F] hover:bg-[#F4F1EA] transition-colors"
                    aria-label="Close notifications"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {alerts.length === 0 ? (
                    <p className="text-xs text-[#778078] py-4 text-center">No active evacuation broadcasts.</p>
                  ) : (
                    alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="p-3 rounded-xl bg-[#FCECEB]/70 border border-[#F2C6C3] text-xs text-[#24352F]"
                      >
                        <div className="flex items-center gap-1.5 font-semibold text-[#B8433B] mb-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{alert.title}</span>
                        </div>
                        <p className="text-[11px] text-[#636E66] line-clamp-2 leading-relaxed">{alert.message}</p>
                        <div className="mt-2 flex items-center justify-between text-[10px] text-[#778078]">
                          <span>Target: {alert.targetDistricts.join(', ')}</span>
                          <span className="text-[#D85B52] font-semibold">{alert.severity}</span>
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
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 bg-white hover:bg-[#F4F1EA] border border-[#E9E6DE] rounded-xl pl-1.5 pr-2.5 py-1 transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover border border-[#E9E6DE]"
                />
                <div className="text-left leading-tight hidden lg:block">
                  <span className="text-xs font-semibold text-[#24352F] block truncate max-w-[110px]">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-[#527563] block">
                    {currentUser.role} &bull; {currentUser.district}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#778078] hidden lg:block" />
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2.5 w-64 bg-white rounded-2xl shadow-elevated border border-[#E9E6DE] p-2 z-50">
                  <div className="px-3 py-2.5 border-b border-[#E9E6DE]">
                    <p className="text-xs font-semibold text-[#24352F]">{currentUser.name}</p>
                    <p className="text-[11px] text-[#778078] truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-[#E8EFE7] text-[#24352F] text-[10px] font-semibold uppercase tracking-wide">
                      Role: {currentUser.role}
                    </span>
                  </div>

                  <div className="py-1.5 space-y-0.5">
                    <Link
                      href={currentUser.role === 'admin' ? '/admin' : currentUser.role === 'volunteer' ? '/volunteer' : '/citizen'}
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-[#24352F] font-semibold hover:bg-[#F4F1EA] rounded-xl transition-colors"
                    >
                      Go to Dashboard
                    </Link>
                    <Link
                      href="/blood"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                    >
                      Blood Bank
                    </Link>
                    <Link
                      href="/donate"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-3 py-2 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                    >
                      Donate Relief &amp; Ledger
                    </Link>

                    {currentUser.role === 'citizen' && (
                      <>
                        <div className="my-1.5 border-t border-[#E9E6DE]" />
                        <p className="px-3 py-1 text-[10px] uppercase font-semibold tracking-wider text-[#778078]">
                          Citizen Services
                        </p>

                        <Link
                          href="/guidelines"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                        >
                          Preparedness Guidelines
                        </Link>
                        <Link
                          href="/citizen/shelters"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                        >
                          Shelters &amp; Resources
                        </Link>
                        <Link
                          href="/citizen/safety"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                        >
                          Safety &amp; Missing Board
                        </Link>
                        <Link
                          href="/citizen/recovery"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                        >
                          Recovery &amp; Rebuild Demands
                        </Link>
                        <Link
                          href="/citizen/contacts"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-3 py-1.5 text-xs text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA] rounded-xl transition-colors"
                        >
                          Emergency Contacts
                        </Link>
                      </>
                    )}
                  </div>

                  <div className="pt-1.5 border-t border-[#E9E6DE]">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                        router.push('/auth');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#D85B52] font-semibold hover:bg-[#FCECEB] rounded-xl transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-1.5 bg-[#527563] hover:bg-[#436152] text-white px-4 py-2 rounded-xl font-semibold text-xs shadow-sm transition-colors"
            >
              <span>Sign In / Join</span>
            </Link>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white border border-[#E9E6DE] text-[#24352F] hover:bg-[#F4F1EA] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F4] border-b border-[#E9E6DE] px-4 pt-2 pb-6 space-y-1.5">
          <p className="text-[11px] font-semibold text-[#778078] uppercase tracking-wider px-3 pt-2">
            Main Navigation
          </p>
          {primaryLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#E8EFE7] text-[#24352F] border border-[#D4E0D2]'
                    : 'text-[#24352F] hover:bg-[#F4F1EA]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#527563]" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <p className="text-[11px] font-semibold text-[#778078] uppercase tracking-wider px-3 pt-4 border-t border-[#E9E6DE]">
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
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E8EFE7] text-[#24352F] font-semibold'
                    : 'text-[#636E66] hover:bg-[#F4F1EA] hover:text-[#24352F]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#668B78]" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
