import React from 'react';
import { Eye, type LucideIcon } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import { formatDateTime, getStatusColor } from '@/lib/utils';

export interface TransactionColumn<T> {
  key: string;
  label: string;
  render: (item: T) => React.ReactNode;
  className?: string;
  /** If true, this column is used as the primary display in mobile card view */
  mobilePrimary?: boolean;
  /** If true, this column is used as the badge in mobile card view */
  mobileBadge?: boolean;
  /** If true, this column is hidden from the mobile card fields grid */
  mobileHidden?: boolean;
}

interface TransactionTableProps<T extends { id: string; status: string }> {
  transactions: T[];
  columns: TransactionColumn<T>[];
  onViewTransaction: (transaction: T) => void;
  emptyStateConfig: {
    icon: LucideIcon;
    label: string;
    description: string;
  };
  /** Custom primary renderer for mobile cards. Falls back to first column or mobilePrimary column. */
  mobilePrimary?: (item: T) => React.ReactNode;
}

export function TransactionTable<T extends { id: string; status: string }>({
  transactions,
  columns,
  onViewTransaction,
  emptyStateConfig,
  mobilePrimary,
}: TransactionTableProps<T>) {
  // Derive mobile card items from columns
  const primaryCol = columns.find((c) => c.mobilePrimary) || columns[0];
  const badgeCol = columns.find((c) => c.mobileBadge) || columns.find((c) => c.key === 'status');
  const fieldCols = columns.filter(
    (c) => !c.mobilePrimary && !c.mobileBadge && !c.mobileHidden && c !== primaryCol && c !== badgeCol
  );

  const mobileItems: MobileCardItem[] = transactions.map((tx) => ({
    id: tx.id,
    primary: mobilePrimary ? mobilePrimary(tx) : primaryCol.render(tx),
    badge: badgeCol ? badgeCol.render(tx) : undefined,
    fields: fieldCols.map((col) => ({
      label: col.label,
      value: col.render(tx),
    })),
    actions: (
      <MobileActionButton
        onClick={() => onViewTransaction(tx)}
        icon={<Eye className="w-4 h-4" />}
        label="View details"
        variant="primary"
      >
        View
      </MobileActionButton>
    ),
  }));

  const emptyNode = (
    <EmptyState
      illustration={emptyStateConfig.icon}
      label={emptyStateConfig.label}
      description={emptyStateConfig.description}
    />
  );

  return (
    <>
      {/* Mobile card view */}
      <MobileCardList items={mobileItems} emptyState={emptyNode} />

      {/* Desktop table view */}
      <div className="hidden sm:block overflow-x-auto">
        <div className="min-w-[640px]">
          <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400 ${column.className || ''}`}
                >
                  {column.label}
                </th>
              ))}
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1}>
                  <EmptyState
                    illustration={emptyStateConfig.icon}
                    label={emptyStateConfig.label}
                    description={emptyStateConfig.description}
                  />
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  {columns.map((column) => (
                    <td key={column.key} className={`px-4 py-3 ${column.className || ''}`}>
                      {column.render(transaction)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewTransaction(transaction)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                      aria-label="View transaction details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}
