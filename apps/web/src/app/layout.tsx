import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { AuthSessionProvider } from '@/components/providers/auth-session-provider';
import { DropdownProvider } from '@/context/DropdownContext';
import { Toaster } from 'sonner';

const nunito = Nunito({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Winalia - Gaming Rewards Platform',
  description: 'Get rewarded for playing video games by competing in Ranked or WinaMatch',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Winalia',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'Winalia',
    title: 'Winalia - Gaming Rewards Platform',
    description: 'Get rewarded for playing video games by competing in Ranked or WinaMatch',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Winalia - Gaming Rewards Platform',
    description: 'Get rewarded for playing video games by competing in Ranked or WinaMatch',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={nunito.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body
        className={`${nunito.className} font-sans bg-white text-gray-900 dark:bg-[#05060a] dark:text-slate-100`}
        style={{ fontFamily: 'var(--font-nunito), Nunito, sans-serif' }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AuthSessionProvider>
            <DropdownProvider>
              {children}
              <Toaster position="top-right" richColors />
            </DropdownProvider>
          </AuthSessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
