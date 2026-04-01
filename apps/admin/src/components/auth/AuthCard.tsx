import React, { ReactNode } from 'react';
import Image from 'next/image';

interface AuthCardProps {
  children: ReactNode;
}

export function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 dark:from-[#080b12] dark:via-[#0d1117] dark:to-[#080b12] p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#7414FF]/20 to-[#C91FB5]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-[#7414FF]/20 to-[#C91FB5]/20 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative fade-in">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7414FF] to-[#C91FB5] shadow-lg shadow-brand-500/25 mb-4 p-3">
            <div className="relative w-full h-full">
              <Image
                src="/Logo/PNG/Logo icône/Logo icône blanc.png"
                alt="Winalia Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            <span className="gradient-text">Winalia</span> Admin
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Sign in to access the admin panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none p-8">
          {children}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-6">
          © {new Date().getFullYear()} Winalia. All rights reserved.
        </p>
      </div>
    </div>
  );
}
