'use client';

type LoadingSpinnerProps = {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  fullHeight?: boolean;
};

const sizeClasses = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-4',
  lg: 'h-12 w-12 border-4',
};

export default function LoadingSpinner({
  size = 'md',
  message,
  fullHeight = false,
}: LoadingSpinnerProps) {
  return (
    <div className={`flex items-center justify-center ${fullHeight ? 'min-h-[60vh]' : 'py-12'}`}>
      <div className="text-center">
        <div
          className={`mb-4 inline-block animate-spin rounded-full border-solid border-winalia-violet border-r-transparent ${sizeClasses[size]}`}
        />
        {message && (
          <p className="text-sm text-slate-500 dark:text-white/60">{message}</p>
        )}
      </div>
    </div>
  );
}
