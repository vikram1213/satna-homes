import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'QAVRA – Trusted Local Services',
  description: 'India\'s most trusted hyperlocal service marketplace. Book verified electricians, plumbers, cooks, drivers and more.',
  keywords: 'local services, home services, electrician, plumber, cook, driver, India, trusted',
  openGraph: {
    title: 'QAVRA – Trusted Local Services',
    description: 'Book verified local service professionals near you.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'toast',
              style: {
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--bg-border)',
                borderRadius: '12px',
              },
              success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
