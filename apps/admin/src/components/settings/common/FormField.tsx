import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FormFieldProps {
  label: string;
  id: string;
  type?: 'text' | 'email' | 'password' | 'textarea' | 'select';
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  icon?: LucideIcon;
  helpText?: string;
  rows?: number;
  options?: { value: string; label: string }[];
  maxLength?: number;
  showCharCount?: boolean;
}

export function FormField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  disabled = false,
  required = false,
  icon: Icon,
  helpText,
  rows = 3,
  options = [],
  maxLength,
  showCharCount = false,
}: FormFieldProps) {
  const baseInputClasses = `w-full rounded-lg border ${
    error
      ? 'border-error-500 focus:ring-error-500'
      : 'border-gray-200 dark:border-gray-800 focus:ring-brand-500'
  } bg-white dark:bg-gray-900 px-4 text-sm text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed`;

  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <div className="relative">
          <textarea
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            rows={rows}
            maxLength={maxLength}
            className={`${baseInputClasses} py-2.5 resize-none`}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
          />
          {showCharCount && maxLength && (
            <div className="absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-600">
              {value.length}/{maxLength}
            </div>
          )}
        </div>
      );
    }

    if (type === 'select') {
      return (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          required={required}
          className={`${baseInputClasses} h-10`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    return (
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-600">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          className={`${baseInputClasses} h-10 ${Icon ? 'pl-10' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
        />
      </div>
    );
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
        {required && <span className="text-error-500 ml-1">*</span>}
      </label>
      
      {renderInput()}
      
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-error-600 dark:text-error-400">
          {error}
        </p>
      )}
      
      {helpText && !error && (
        <p id={`${id}-help`} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {helpText}
        </p>
      )}
    </div>
  );
}
