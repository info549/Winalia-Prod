'use client';

import { forwardRef, useState } from 'react';
import { Eye, EyeOff, LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  showPasswordToggle?: boolean;
}

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ label, icon: Icon, error, showPasswordToggle, type, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    return (
      <div className="space-y-1.5">
        <label htmlFor={props.id || props.name} className="block text-xs font-medium text-gray-700 sm:text-sm">
          {label}
        </label>
        <div className="group relative">
          {Icon && (
            <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet sm:h-5 sm:w-5" />
          )}
          <input
            ref={ref}
            type={inputType}
            autoComplete={isPassword ? 'new-password' : props.autoComplete}
            data-lpignore={isPassword ? 'true' : undefined}
            className={`w-full rounded-2xl border border-purple-100 bg-white py-2.5 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/70 focus:ring-2 focus:ring-purple-100 focus:outline-none sm:py-3 ${
              Icon ? 'pl-11 sm:pl-12' : 'pl-4'
            } ${isPassword && showPasswordToggle ? 'pr-12' : 'pr-4'} ${
              error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : ''
            } ${className || ''}`}
            {...props}
          />
          {isPassword && showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-winalia-violet"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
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

AuthInput.displayName = 'AuthInput';

export default AuthInput;