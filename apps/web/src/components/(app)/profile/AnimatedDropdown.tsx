'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type AnimatedDropdownProps<T = string> = {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
  isOpen: boolean;
  onToggle: () => void;
  renderOption?: (option: T) => React.ReactNode;
  renderValue?: (value: T) => React.ReactNode;
  className?: string;
  'aria-label'?: string;
};

export default function AnimatedDropdown<T = string>({
  label,
  value,
  options,
  onChange,
  isOpen,
  onToggle,
  renderOption,
  renderValue,
  className = '',
  'aria-label': ariaLabel,
}: AnimatedDropdownProps<T>) {
  const displayValue = renderValue ? renderValue(value) : String(value);
  
  return (
    <div className={`relative ${className}`}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative flex w-full items-center justify-center rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
        aria-label={ariaLabel || `Select ${label}`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span>{displayValue}</span>
        <ChevronDown className="absolute right-4 h-4 w-4 text-gray-500 dark:text-white/60" aria-hidden />
      </motion.button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0c1022]"
        >
          <div className="max-h-60 overflow-auto p-1">
            {options.map((option, index) => {
              const isActive = option === value;
              const optionDisplay = renderOption ? renderOption(option) : String(option);
              
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    onToggle();
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gray-100 dark:hover:bg-white/5 ${
                    isActive ? 'bg-gray-200 text-gray-900 dark:bg-white/10 dark:text-white' : 'text-gray-700 dark:text-white/80'
                  }`}
                >
                  {optionDisplay}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
