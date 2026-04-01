import React from 'react';
import { Save, Loader2, Check } from 'lucide-react';

interface SaveButtonProps {
  isSubmitting: boolean;
  isSuccess?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  children?: React.ReactNode;
}

export function SaveButton({
  isSubmitting,
  isSuccess = false,
  disabled = false,
  onClick,
  type = 'submit',
  children = 'Save Changes',
}: SaveButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isSubmitting || disabled}
      className={`flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
        isSuccess
          ? 'bg-success-600 hover:bg-success-700'
          : 'bg-gradient-to-r from-brand-500 to-brand-600 hover:shadow-lg hover:shadow-brand-500/25'
      }`}
    >
      {isSubmitting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Saving...
        </>
      ) : isSuccess ? (
        <>
          <Check className="w-4 h-4" />
          Saved!
        </>
      ) : (
        <>
          <Save className="w-4 h-4" />
          {children}
        </>
      )}
    </button>
  );
}
