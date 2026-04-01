import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthMeterProps {
  password: string;
}

interface PasswordRequirement {
  label: string;
  met: boolean;
}

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const requirements: PasswordRequirement[] = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains number', met: /[0-9]/.test(password) },
    { label: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  ];

  const metCount = requirements.filter(req => req.met).length;
  const strength = metCount === 0 ? 0 : metCount <= 2 ? 1 : metCount <= 3 ? 2 : metCount <= 4 ? 3 : 4;
  
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = [
    '',
    'bg-error-500',
    'bg-warning-500',
    'bg-blue-500',
    'bg-success-500',
  ];

  return (
    <div className="space-y-3">
      {/* Strength Bar */}
      {password && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Password Strength
            </span>
            <span className={`text-xs font-semibold ${
              strength === 1 ? 'text-error-600 dark:text-error-400' :
              strength === 2 ? 'text-warning-600 dark:text-warning-400' :
              strength === 3 ? 'text-blue-600 dark:text-blue-400' :
              strength === 4 ? 'text-success-600 dark:text-success-400' :
              'text-gray-500'
            }`}>
              {strengthLabels[strength]}
            </span>
          </div>
          <div className="flex gap-1 h-1.5">
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`flex-1 rounded-full transition-all ${
                  level <= strength
                    ? strengthColors[strength]
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Requirements Checklist */}
      <div className="space-y-2">
        {requirements.map((req, index) => (
          <div
            key={index}
            className={`flex items-center gap-2 text-xs transition-colors ${
              req.met
                ? 'text-success-600 dark:text-success-400'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
              req.met
                ? 'bg-success-100 dark:bg-success-900/30'
                : 'bg-gray-100 dark:bg-gray-800'
            }`}>
              {req.met ? (
                <Check className="w-3 h-3" />
              ) : (
                <X className="w-3 h-3" />
              )}
            </div>
            <span>{req.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
