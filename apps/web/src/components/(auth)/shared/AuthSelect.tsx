'use client';

import { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const AuthSelect = forwardRef<HTMLSelectElement, AuthSelectProps>(
  ({ label, icon: Icon, error, options, placeholder, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label htmlFor={props.id || props.name} className="block text-xs font-medium text-gray-700 sm:text-sm">
          {label}
        </label>
        <div className="group relative">
          {Icon && (
            <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet sm:h-5 sm:w-5" />
          )}
          <select
            ref={ref}
            className={`w-full appearance-none rounded-2xl border border-purple-100 bg-white py-2.5 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/60 focus:ring-2 focus:ring-purple-100 focus:outline-none sm:py-3 ${
              Icon ? 'pl-11 sm:pl-12' : 'pl-4'
            } pr-10 ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : ''} ${className || ''}`}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-red-600 sm:text-sm"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

AuthSelect.displayName = 'AuthSelect';

export default AuthSelect;