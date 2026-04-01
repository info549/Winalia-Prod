"use client";

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, FileText, Download, ClipboardList, CheckCircle, ShieldCheck, Clock, ArrowRight,
  Users, Gamepad2, DollarSign, MessageSquare, AlertTriangle, ShoppingBag, UserCheck, Wallet
} from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { useDropdown } from '@/context/DropdownContext';

const DROPDOWN_ID = 'global-search';

interface GlobalSearchProps {
  onOpen?: () => void;
}

interface QuickAction {
  label: string;
  icon: React.ElementType;
  path?: string;
  action?: () => void;
  description: string;
}

interface RecentPage {
  label: string;
  path: string;
  timestamp: Date;
}

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'users' | 'matches' | 'transactions' | 'tickets' | 'disputes' | 'orders' | 'kyc' | 'deposits' | 'withdrawals';
  path: string;
  icon: React.ElementType;
}

interface SearchCategory {
  name: string;
  icon: React.ElementType;
  color: string;
}

export function GlobalSearch({ onOpen }: GlobalSearchProps) {
  const router = useRouter();
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Focus trap and ESC key handlers
  useModalFocusTrap(searchPanelRef, isOpen);
  useEscapeKey(isOpen, closeDropdown);

  // Search categories configuration
  const categories: Record<string, SearchCategory> = {
    users: { name: 'Users', icon: Users, color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400' },
    matches: { name: 'Matches', icon: Gamepad2, color: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400' },
    transactions: { name: 'Transactions', icon: DollarSign, color: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400' },
    deposits: { name: 'Deposits', icon: Wallet, color: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
    withdrawals: { name: 'Withdrawals', icon: Wallet, color: 'bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400' },
    tickets: { name: 'Support Tickets', icon: MessageSquare, color: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400' },
    disputes: { name: 'Disputes', icon: AlertTriangle, color: 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400' },
    orders: { name: 'Shop Orders', icon: ShoppingBag, color: 'bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400' },
    kyc: { name: 'KYC Requests', icon: UserCheck, color: 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  };

  // Mock searchable data (in production, this would come from API)
  const allSearchableData: SearchResult[] = [
    // Users
    { id: '1', title: 'john.doe@example.com', subtitle: 'John Doe • Active', category: 'users', path: '/users', icon: Users },
    { id: '2', title: 'jane.smith@example.com', subtitle: 'Jane Smith • Verified', category: 'users', path: '/users', icon: Users },
    { id: '3', title: 'mike.wilson@example.com', subtitle: 'Mike Wilson • Pending KYC', category: 'users', path: '/users', icon: Users },
    
    // Matches
    { id: '4', title: 'Match #12345', subtitle: 'CS:GO • Live', category: 'matches', path: '/matches', icon: Gamepad2 },
    { id: '5', title: 'Match #12346', subtitle: 'Dota 2 • Completed', category: 'matches', path: '/matches', icon: Gamepad2 },
    
    // Transactions
    { id: '6', title: 'Transaction #TXN-8901', subtitle: '$500.00 • Completed', category: 'transactions', path: '/wallets', icon: DollarSign },
    { id: '7', title: 'Transaction #TXN-8902', subtitle: '$250.00 • Pending', category: 'transactions', path: '/wallets', icon: DollarSign },
    
    // Deposits
    { id: '8', title: 'Deposit #DEP-4521', subtitle: '$100.00 • Credit Card', category: 'deposits', path: '/deposits', icon: Wallet },
    { id: '9', title: 'Deposit #DEP-4522', subtitle: '$500.00 • PayPal', category: 'deposits', path: '/deposits', icon: Wallet },
    { id: '10', title: 'Deposit #DEP-4523', subtitle: '$75.00 • Crypto', category: 'deposits', path: '/deposits', icon: Wallet },
    
    // Withdrawals
    { id: '11', title: 'Withdrawal #WTH-7891', subtitle: '$200.00 • Bank Transfer', category: 'withdrawals', path: '/withdrawals', icon: Wallet },
    { id: '12', title: 'Withdrawal #WTH-7892', subtitle: '$150.00 • PayPal', category: 'withdrawals', path: '/withdrawals', icon: Wallet },
    
    // Support Tickets
    { id: '13', title: 'Ticket #TKT-5678', subtitle: 'Payment Issue • High Priority', category: 'tickets', path: '/support', icon: MessageSquare },
    { id: '14', title: 'Ticket #TKT-5679', subtitle: 'Account Access • Medium', category: 'tickets', path: '/support', icon: MessageSquare },
    { id: '15', title: 'Ticket #TKT-5680', subtitle: 'General Inquiry • Low', category: 'tickets', path: '/support', icon: MessageSquare },
    
    // Disputes
    { id: '16', title: 'Dispute #DIS-3456', subtitle: 'Match Result • Open', category: 'disputes', path: '/disputes', icon: AlertTriangle },
    { id: '17', title: 'Dispute #DIS-3457', subtitle: 'Payment Issue • Resolved', category: 'disputes', path: '/disputes', icon: AlertTriangle },
    
    // Shop Orders
    { id: '18', title: 'Order #ORD-9012', subtitle: '$45.99 • Shipped', category: 'orders', path: '/shop', icon: ShoppingBag },
    { id: '19', title: 'Order #ORD-9013', subtitle: '$29.99 • Processing', category: 'orders', path: '/shop', icon: ShoppingBag },
    
    // KYC Requests
    { id: '20', title: 'KYC #KYC-2345', subtitle: 'john.doe@example.com • Pending Review', category: 'kyc', path: '/kyc', icon: UserCheck },
    { id: '21', title: 'KYC #KYC-2346', subtitle: 'jane.smith@example.com • Approved', category: 'kyc', path: '/kyc', icon: UserCheck },
  ];

  // Quick actions
  const quickActions: QuickAction[] = [
    { label: 'Create Article', icon: FileText, path: '/blog/new', description: 'Write a new blog post' },
    { label: 'Export Reports', icon: Download, path: '/', description: 'Download data reports', action: () => {} },
    { label: 'Admin Audit Log', icon: ClipboardList, path: '/audit', description: 'View admin activities' },
    { label: 'Approve Deposits', icon: CheckCircle, path: '/deposits?status=pending', description: 'Review pending deposits' },
    { label: 'Review KYC', icon: ShieldCheck, path: '/kyc', description: 'Verify user documents' },
  ];

  // Mock recent pages (in production, this would come from localStorage or a hook)
  const recentPages: RecentPage[] = [
    { label: 'Dashboard', path: '/', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
    { label: 'Users', path: '/users', timestamp: new Date(Date.now() - 1000 * 60 * 15) },
    { label: 'Deposits', path: '/deposits', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
  ];

  // Filter search results based on query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return allSearchableData.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.subtitle.toLowerCase().includes(query)
    ).slice(0, 10); // Limit to 10 results
  }, [searchQuery, allSearchableData]);

  // Group results by category
  const groupedResults = useMemo(() => {
    const grouped: Record<string, SearchResult[]> = {};
    searchResults.forEach(result => {
      if (!grouped[result.category]) {
        grouped[result.category] = [];
      }
      grouped[result.category].push(result);
    });
    return grouped;
  }, [searchResults]);

  // Cmd/Ctrl + K shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        openDropdown(DROPDOWN_ID);
        onOpen?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onOpen, openDropdown]);

  const handleQuickAction = (action: QuickAction) => {
    closeDropdown();
    if (action.action) {
      action.action();
    } else if (action.path) {
      router.push(action.path);
    }
  };

  const handleRecentPage = (page: RecentPage) => {
    closeDropdown();
    router.push(page.path);
  };

  const handleSearchResult = (result: SearchResult) => {
    closeDropdown();
    router.push(result.path);
    setSearchQuery('');
  };

  return (
    <>
      {/* Search Input */}
      <div className="hidden lg:block">
        <form>
          <div className="relative">
            <span className="absolute -translate-y-1/2 left-4 top-1/2 pointer-events-none">
              <Search className="w-5 h-5 text-text-color-secondary" />
            </span>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search or type command..."
              onClick={() => openDropdown(DROPDOWN_ID)}
              onFocus={() => openDropdown(DROPDOWN_ID)}
              className="h-11 w-full rounded-lg border border-border-color bg-surface py-2.5 pl-12 pr-14 text-sm text-text-color shadow-theme-xs placeholder:text-text-color-muted focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 xl:w-[430px]"
            />
            <button className="absolute right-2.5 top-1/2 inline-flex -translate-y-1/2 items-center gap-0.5 rounded-lg border border-border-color bg-surface-alt px-[7px] py-[4.5px] text-xs -tracking-[0.2px] text-text-color-secondary">
              <span>⌘</span>
              <span>K</span>
            </button>
          </div>
        </form>
      </div>

      {/* Search Panel Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-start justify-center bg-overlay/50 p-4 pt-20"
          onClick={closeDropdown}
          data-dropdown-content
          data-dropdown-id={DROPDOWN_ID}
        >
          <div
            ref={searchPanelRef}
            className="w-full max-w-2xl rounded-2xl bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
          >
            <div className="p-4 border-b border-border-color">
              <h2 id="search-title" className="text-lg font-semibold text-text-color mb-3">
                Quick Search
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted" />
                <input
                  type="text"
                  placeholder="Search users, matches, transactions..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 rounded-lg border border-border-color bg-transparent pl-10 pr-4 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>
            <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
              {/* Search Results */}
              {searchQuery.trim() && searchResults.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-text-color-secondary px-1">
                    Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                  </p>
                  {Object.entries(groupedResults).map(([categoryKey, results]) => {
                    const category = categories[categoryKey];
                    const CategoryIcon = category.icon;
                    return (
                      <div key={categoryKey}>
                        <div className="flex items-center gap-2 mb-2 px-1">
                          <div className={`w-5 h-5 rounded flex items-center justify-center ${category.color}`}>
                            <CategoryIcon className="w-3 h-3" />
                          </div>
                          <p className="text-xs font-semibold text-text-color-secondary">{category.name}</p>
                        </div>
                        <div className="space-y-1">
                          {results.map((result) => {
                            const ResultIcon = result.icon;
                            return (
                              <button
                                key={result.id}
                                onClick={() => handleSearchResult(result)}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-hover text-left group transition-colors"
                              >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${category.color} group-hover:scale-105 transition-transform`}>
                                  <ResultIcon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-text-color truncate">{result.title}</p>
                                  <p className="text-xs text-text-color-muted truncate">{result.subtitle}</p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-text-color-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : searchQuery.trim() && searchResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8">
                  <Search className="w-10 h-10 text-gray-300 dark:text-gray-700 mb-3" />
                  <p className="text-sm text-text-color-secondary">No results found for "{searchQuery}"</p>
                  <p className="text-xs text-text-color-muted mt-1">Try searching for users, matches, transactions, or tickets</p>
                </div>
              ) : (
                <>
                  {/* Quick Actions */}
                  <div>
                    <p className="text-xs font-semibold text-text-color-secondary mb-2 px-1">Quick Actions</p>
                    <div className="space-y-1">
                      {quickActions.map((action) => {
                        const Icon = action.icon;
                        return (
                          <button
                            key={action.label}
                            onClick={() => handleQuickAction(action)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-hover text-left group transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center group-hover:bg-brand-200 dark:group-hover:bg-brand-500/30 transition-colors">
                              <Icon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-text-color">{action.label}</p>
                              <p className="text-xs text-text-color-muted truncate">{action.description}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-text-color-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent Pages */}
                  <div>
                    <p className="text-xs font-semibold text-text-color-secondary mb-2 px-1">Recent Pages</p>
                    <div className="space-y-1">
                      {recentPages.map((page) => (
                        <button
                          key={page.path}
                          onClick={() => handleRecentPage(page)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-hover text-left group transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors">
                            <Clock className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-color">{page.label}</p>
                            <p className="text-xs text-text-color-muted">
                              {Math.floor((Date.now() - page.timestamp.getTime()) / 60000)}m ago
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-text-color-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="pt-3 border-t border-border-color">
                <p className="text-xs text-text-color-muted text-center">
                  Press ESC to close • ⌘K to open
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
