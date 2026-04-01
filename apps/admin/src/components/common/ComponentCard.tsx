import React from "react";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  desc?: string;
  variant?: 'default' | 'muted';
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
  variant = 'default',
}) => {
  const variantStyles = {
    default: 'bg-surface border-border-color',
    muted: 'bg-surface-alt border-border-light',
  };
  return (
    <div
      className={`rounded-2xl border ${variantStyles[variant]} ${className}`}
    >
      {/* Card Header */}
      <div className="px-6 py-5">
        <h3 className="text-base font-medium text-text-color">
          {title}
        </h3>
        {desc && (
          <p className="mt-1 text-sm text-text-color-secondary">
            {desc}
          </p>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 border-t border-border-light sm:p-6">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default ComponentCard;
