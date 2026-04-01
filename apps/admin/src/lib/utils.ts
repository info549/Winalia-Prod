import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-EU', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function truncateAddress(address: string, chars = 6): string {
  if (address.length <= chars * 2) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
    approved: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
    completed: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
    resolved: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
    pending: 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
    processing: 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400',
    in_progress: 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400',
    under_review: 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400',
    waiting: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    rejected: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
    cancelled: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
    banned: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
    suspended: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    open: 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
    closed: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    disputed: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
    matched: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400',
    not_submitted: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    low: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    medium: 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400',
    high: 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
    urgent: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
  };
  return colors[status] || 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
}

export function getPriorityColor(priority: string): string {
  return getStatusColor(priority);
}