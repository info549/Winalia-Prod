type SectionBadgeProps = {
  label: string;
  className?: string;
  variant?: 'light' | 'dark';
};

export function SectionBadge({ label, className = '', variant = 'light' }: SectionBadgeProps) {
  const text = label.toUpperCase();
  
  const variantStyles = {
    light: 'border-purple-200/60 bg-purple-50/80 text-purple-700',
    dark: 'border-white/15 bg-gradient-to-r from-winalia-violet/30 via-winalia-rose/25 to-transparent text-white/80',
  };
  
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${variantStyles[variant]} ${className}`}
    >
      {text}
    </span>
  );
}
