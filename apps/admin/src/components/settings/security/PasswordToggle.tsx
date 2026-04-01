import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordToggleProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  label?: string;
  required?: boolean;
}

export function PasswordToggle({
  id,
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  label,
  required = false,
}: PasswordToggleProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
          {required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full h-10 rounded-lg border ${
            error
              ? 'border-error-500 focus:ring-error-500'
              : 'border-gray-200 dark:border-gray-800 focus:ring-brand-500'
          } bg-white dark:bg-gray-900 px-4 pr-10 text-sm text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400 transition-colors"
          tabIndex={-1}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>
      
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-error-600 dark:text-error-400">
          {error}
        </p>
      )}
    </div>
  );
}
