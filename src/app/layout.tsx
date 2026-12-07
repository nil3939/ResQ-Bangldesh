import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { TopAnnouncementBar } from '@/components/layout/TopAnnouncementBar';
import { MainNavbar } from '@/components/layout/MainNavbar';
import { Footer } from '@/components/layout/Footer';
import { ToastContainer } from '@/components/layout/ToastContainer';

export const metadata: Metadata = {
  title: 'ResQ Bangladesh - National Disaster Relief Resource Management System',
  description:
    'Integrated Emergency Dispatch, Leaflet GIS Disaster Mapping, Volunteer Mobilization, and AI Cyber Threat Defense System.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f8faf9] text-gray-900">
        <AppProvider>
          <TopAnnouncementBar />
          <MainNavbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
