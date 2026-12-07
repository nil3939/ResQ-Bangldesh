import type { Metadata } from 'next';
import { Inter, Hind_Siliguri } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { TopAnnouncementBar } from '@/components/layout/TopAnnouncementBar';
import { MainNavbar } from '@/components/layout/MainNavbar';
import { Footer } from '@/components/layout/Footer';
import { ToastContainer } from '@/components/layout/ToastContainer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ResQ Bangladesh — National Disaster Relief & Humanitarian Coordination',
  description:
    'Integrated Emergency Dispatch, Leaflet GIS Disaster Mapping, Volunteer Mobilization, AI Medical Triage, and National Cyber Defense System.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${hindSiliguri.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#24352F] font-sans">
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
