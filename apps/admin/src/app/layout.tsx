'use client';

import { Nunito } from 'next/font/google';
import { useEffect } from 'react';
import './globals.css';
import '@/styles/theme.css';
import "flatpickr/dist/flatpickr.css";
import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { CSRFProvider } from '@/context/CSRFContext';
import { setupGlobalErrorHandlers } from '@/lib/errors/globalHandler';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    setupGlobalErrorHandlers();
  }, []);

  return (
    <html lang="en" className={nunito.variable}>
      <body 
        className={`${nunito.className} dark:bg-gray-900`}
        style={{ fontFamily: 'var(--font-nunito), Nunito, sans-serif' }}
      >
        <ThemeProvider>
          <AuthProvider>
            <CSRFProvider>
              <SidebarProvider>{children}</SidebarProvider>
            </CSRFProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}