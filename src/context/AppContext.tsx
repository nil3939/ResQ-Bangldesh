'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, DisasterAlert } from '@/types';
import { getSocket } from '@/lib/socket-client';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  authLoaded: boolean;
  login: (user: User, token?: string) => void;
  logout: () => void;
  selectedDistrict: string;
  setSelectedDistrict: (district: string) => void;
  alerts: DisasterAlert[];
  notifications: string[];
  dismissAlert: (id: string) => void;
  addNotification: (text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Strictly locked by default on first visit — requires explicit Sign Up or Sign In
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authLoaded, setAuthLoaded] = useState<boolean>(false);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Verify stored JWT session on client load
  useEffect(() => {
    let active = true;

    async function verifyStoredSession() {
      if (typeof window === 'undefined') return;
      const storedToken = localStorage.getItem('resq_token');

      if (!storedToken) {
        localStorage.removeItem('resq_user');
        if (active) {
          setCurrentUser(null);
          setIsAuthenticated(false);
          setAuthLoaded(true);
        }
        return;
      }

      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify', token: storedToken }),
        });
        const data = await res.json();

        if (active) {
          if (res.ok && data.valid && data.user) {
            setCurrentUser(data.user);
            setIsAuthenticated(true);
            localStorage.setItem('resq_user', JSON.stringify(data.user));
          } else {
            localStorage.removeItem('resq_user');
            localStorage.removeItem('resq_token');
            setCurrentUser(null);
            setIsAuthenticated(false);
          }
          setAuthLoaded(true);
        }
      } catch {
        if (active) {
          localStorage.removeItem('resq_user');
          localStorage.removeItem('resq_token');
          setCurrentUser(null);
          setIsAuthenticated(false);
          setAuthLoaded(true);
        }
      }
    }

    verifyStoredSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    // Fetch initial alerts
    fetch('/api/alerts')
      .then((res) => res.json())
      .then((data) => {
        if (data.alerts) setAlerts(data.alerts);
      })
      .catch((err) => console.error('Alerts fetch failed', err));

    // Connect Socket.IO only when authenticated
    const socket = getSocket();
    if (socket && currentUser) {
      socket.emit('join:role', currentUser.role);

      socket.on('alert:broadcast', (newAlert: DisasterAlert) => {
        setAlerts((prev) => [newAlert, ...prev]);
        addNotification(`Emergency Alert: ${newAlert.title}`);
      });

      socket.on('request:new', (req: any) => {
        if (currentUser.role === 'admin' || currentUser.role === 'volunteer') {
          addNotification(`New ${req.finalPriority} SOS Request: ${req.category} in ${req.location.district}`);
        }
      });

      socket.on('security:alert', (sample: any) => {
        if (currentUser.role === 'admin') {
          addNotification(
            `Critical Cyber Alert: ${sample.detection.predictedClass} (Threat Score: ${sample.detection.wosrScore})`
          );
        }
      });
    }

    // Serverless / Vercel real-time polling fallback (every 15s)
    const pollInterval = setInterval(() => {
      fetch('/api/alerts')
        .then((res) => res.json())
        .then((data) => {
          if (data.alerts) setAlerts(data.alerts);
        })
        .catch(() => {});
    }, 15000);

    return () => {
      clearInterval(pollInterval);
      socket?.off('alert:broadcast');
      socket?.off('request:new');
      socket?.off('security:alert');
    };
  }, [currentUser?.role]);

  const addNotification = (text: string) => {
    setNotifications((prev) => [text, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((item) => item !== text));
    }, 6000);
  };

  const login = (user: User, token?: string) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setAuthLoaded(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('resq_user', JSON.stringify(user));
      if (token) localStorage.setItem('resq_token', token);
    }
    addNotification(`Signed in successfully as ${user.name} (${user.role.toUpperCase()})`);
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('resq_user');
      localStorage.removeItem('resq_token');
    }
    addNotification('You have signed out. All role portals are now locked.');
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        authLoaded,
        login,
        logout,
        selectedDistrict,
        setSelectedDistrict,
        alerts,
        notifications,
        dismissAlert,
        addNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
