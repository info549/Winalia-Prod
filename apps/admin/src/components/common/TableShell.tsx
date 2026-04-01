import React from 'react';

interface TableShellProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'muted';
}

export function TableShell({ children, className = '', variant = 'default' }: TableShellProps) {
  const variantStyles = {
    default: 'border-border-color',
    muted: 'border-border-light',
  };

  return (
    <div className={`overflow-x-auto -mx-4 sm:mx-0 ${className}`}>
      <div className="inline-block min-w-full align-middle">
        <div className={`overflow-hidden rounded-none sm:rounded-lg border ${variantStyles[variant]}`}>
          <table className="min-w-[640px] w-full divide-y divide-border-color">
            {children}
          </table>
        </div>
      </div>
    </div>
  );
}

interface TableHeaderProps {
  children: React.ReactNode;
}

export function TableHeader({ children }: TableHeaderProps) {
  return (
    <thead className="bg-surface-alt">
      <tr>{children}</tr>
    </thead>
  );
}

interface TableHeadCellProps {
  children: React.ReactNode;
  className?: string;
}

export function TableHeadCell({ children, className = '' }: TableHeadCellProps) {
  return (
    <th
      scope="col"
      className={`px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 text-left text-xs font-medium text-text-color-secondary uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

interface TableBodyProps {
  children: React.ReactNode;
}

export function TableBody({ children }: TableBodyProps) {
  return (
    <tbody className="bg-surface divide-y divide-border-color">
      {children}
    </tbody>
  );
}

interface TableRowProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function TableRow({ children, onClick, className = '' }: TableRowProps) {
  return (
    <tr
      onClick={onClick}
      className={`${
        onClick ? 'cursor-pointer hover:bg-surface-hover' : ''
      } ${className}`}
    >
      {children}
    </tr>
  );
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

export function TableCell({ children, className = '' }: TableCellProps) {
  return (
    <td className={`px-3 sm:px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-text-color ${className}`}>
      {children}
    </td>
  );
}
