'use client';

import React, { useState } from 'react';
import { Eye, FileText, History } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import { getPreviewProps } from '@/lib/shop/preview';
import type { ShopProduct } from '@/types';

type TabKey = 'preview' | 'details' | 'history';

const TABS: { key: TabKey; label: string; icon: React.ElementType; gradient: string }[] = [
  { key: 'preview', label: 'Preview', icon: Eye, gradient: 'from-blue-500 to-blue-600' },
  { key: 'details', label: 'Details', icon: FileText, gradient: 'from-purple-500 to-purple-600' },
  { key: 'history', label: 'History', icon: History, gradient: 'from-orange-500 to-orange-600' },
];

interface ProductPreviewModalTabbedProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
}

export function ProductPreviewModalTabbed({ isOpen, onClose, product }: ProductPreviewModalTabbedProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('preview');

  if (!product) return null;

  const preview = getPreviewProps(product);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={`Preview: ${preview.title}`}
      size="lg"
    >
      {/* Tab Navigation */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 border-b border-border-color">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                isActive
                  ? `bg-gradient-to-r ${tab.gradient} text-white shadow-md`
                  : 'text-text-color-secondary hover:bg-surface-hover'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'preview' && (
          <PreviewTab product={product} preview={preview} />
        )}
        {activeTab === 'details' && (
          <DetailsTab product={product} preview={preview} />
        )}
        {activeTab === 'history' && (
          <HistoryTab product={product} />
        )}
      </div>
    </ModalShell>
  );
}

/* ── Tab Components ──────────────────────────────────────────────── */

function PreviewTab({ product, preview }: { product: ShopProduct; preview: ReturnType<typeof getPreviewProps> }) {
  return (
    <div className="space-y-5">
      {/* Visual Preview Card */}
      <div className={`rounded-2xl p-6 ${preview.bgClassName} border border-border-color`}>
        <div className="flex flex-col items-center text-center gap-4">
          {/* Image / color swatch */}
          {preview.imageUrl ? (
            <div className="w-32 h-32 rounded-xl overflow-hidden bg-surface shadow-lg">
              <img src={preview.imageUrl} alt={preview.title} className="w-full h-full object-cover" />
            </div>
          ) : preview.colorHex ? (
            <div
              className="w-32 h-32 rounded-xl shadow-lg border border-white/20"
              style={{ backgroundColor: preview.colorHex }}
            />
          ) : (
            <div className="w-32 h-32 rounded-xl bg-surface-hover flex items-center justify-center text-text-color-muted text-sm">
              No preview
            </div>
          )}

          {/* Title + badges */}
          <div>
            <h3 className="text-xl font-bold text-text-color">{preview.title}</h3>
            {preview.effectLabel && (
              <p className="text-sm text-text-color-secondary mt-0.5 italic">{preview.effectLabel}</p>
            )}
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="inline-flex px-2.5 py-1 text-xs font-medium rounded-full bg-surface border border-border-color text-text-color-secondary">
                {preview.typeLabel}
              </span>
              {preview.rarityBadge && (
                <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${preview.rarityBadge.className}`}>
                  {preview.rarityBadge.label}
                </span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="px-5 py-2.5 rounded-xl bg-surface border border-border-color">
            <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{preview.priceLabel}</p>
          </div>

          {/* Status Badge */}
          <div>
            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
              product.status === 'active' ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
              : product.status === 'hidden' ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
              : product.status === 'upcoming' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
              : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300'
            }`}>
              {product.status.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="rounded-xl border border-border-color bg-surface-alt p-4">
        <p className="text-sm text-text-color-secondary">{preview.subtitle}</p>
      </div>
    </div>
  );
}

function DetailsTab({ product, preview }: { product: ShopProduct; preview: ReturnType<typeof getPreviewProps> }) {
  return (
    <div className="space-y-4">
      {/* Product Information */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Product Information</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-text-color-muted">Title</p>
            <p className="text-sm font-medium text-text-color">{product.title}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Type</p>
            <p className="text-sm font-medium text-text-color">{preview.typeLabel}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Status</p>
            <p className="text-sm font-medium text-text-color capitalize">{product.status}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Rarity</p>
            <p className="text-sm font-medium text-text-color">{product.rarity || '—'}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Collection</p>
            <p className="text-sm font-medium text-text-color">{product.collection || '—'}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Currency</p>
            <p className="text-sm font-medium text-text-color">{product.currency}</p>
          </div>
        </div>
        <div className="pt-3 border-t border-border-color">
          <p className="text-xs text-text-color-muted mb-1">Description</p>
          <p className="text-sm text-text-color-secondary">{product.description}</p>
        </div>
      </div>

      {/* Pricing Information */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Pricing</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-text-color-muted">Base Price</p>
            <p className="text-sm font-medium text-text-color">{preview.priceLabel}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Free Promo</p>
            <p className="text-sm font-medium text-text-color">{product.isFreePromo ? 'Yes' : 'No'}</p>
          </div>
          {product.discount && (
            <>
              <div>
                <p className="text-xs text-text-color-muted">Discount</p>
                <p className="text-sm font-medium text-text-color">
                  {product.discount.type === 'percentage' ? `${product.discount.value}%` : `${product.discount.value} off`}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-color-muted">Discount Active</p>
                <p className="text-sm font-medium text-text-color">{product.discount.isActive ? 'Yes' : 'No'}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sales Statistics */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Sales Statistics</h4>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-text-color-muted">Total Sales</p>
            <p className="text-lg font-bold text-text-color">{product.salesCount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Ownership Count</p>
            <p className="text-lg font-bold text-text-color">{product.ownershipCount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Revenue</p>
            <p className="text-lg font-bold text-success-600">
              {(product.salesCount * product.priceCoins).toLocaleString()} W-Coins
            </p>
          </div>
        </div>
      </div>

      {/* Inventory */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Inventory</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-text-color-muted">Type</p>
            <p className="text-sm font-medium text-text-color capitalize">{product.inventoryType}</p>
          </div>
          {product.inventoryType === 'limited' && (
            <>
              <div>
                <p className="text-xs text-text-color-muted">Stock</p>
                <p className="text-sm font-medium text-text-color">
                  {product.stockRemaining ?? 0} / {product.stockTotal ?? 0}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Metadata */}
      <div className="rounded-xl border border-border-color bg-surface-alt p-4 space-y-2">
        <h4 className="text-sm font-semibold text-text-color">Metadata</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-text-color-muted">Created At</p>
            <p className="text-text-color">{new Date(product.createdAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Updated At</p>
            <p className="text-text-color">{new Date(product.updatedAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Product ID</p>
            <p className="text-text-color font-mono text-xs">{product.id}</p>
          </div>
          {product.createdBy && (
            <div>
              <p className="text-xs text-text-color-muted">Created By</p>
              <p className="text-text-color">{product.createdBy}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HistoryTab({ product }: { product: ShopProduct }) {
  // Mock sales history data
  const salesHistory = [
    { date: '2024-03-20', sales: 12, revenue: product.priceCoins * 12 },
    { date: '2024-03-19', sales: 8, revenue: product.priceCoins * 8 },
    { date: '2024-03-18', sales: 15, revenue: product.priceCoins * 15 },
    { date: '2024-03-17', sales: 10, revenue: product.priceCoins * 10 },
    { date: '2024-03-16', sales: 7, revenue: product.priceCoins * 7 },
  ];

  const recentPurchases = [
    { username: 'user123', date: '2024-03-20 14:30', price: product.priceCoins },
    { username: 'player456', date: '2024-03-20 12:15', price: product.priceCoins },
    { username: 'gamer789', date: '2024-03-19 18:45', price: product.priceCoins },
    { username: 'pro_player', date: '2024-03-19 09:20', price: product.priceCoins },
  ];

  const maxSales = Math.max(...salesHistory.map(h => h.sales));

  return (
    <div className="space-y-4">
      {/* Sales Chart */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Sales History (Last 30 Days)</h4>
        <div className="space-y-2">
          {salesHistory.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-xs text-text-color-muted w-20">{item.date}</span>
              <div className="flex-1 bg-surface-alt rounded-full h-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-brand-500 to-brand-600 h-full flex items-center justify-end px-2 transition-all"
                  style={{ width: `${(item.sales / maxSales) * 100}%` }}
                >
                  <span className="text-xs font-medium text-white">{item.sales}</span>
                </div>
              </div>
              <span className="text-xs text-text-color-secondary w-24 text-right">
                {item.revenue.toLocaleString()} W-C
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Price History */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Price History</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between py-2 border-b border-border-color">
            <div>
              <p className="text-sm font-medium text-text-color">Current Price</p>
              <p className="text-xs text-text-color-muted">{new Date().toLocaleDateString()}</p>
            </div>
            <p className="text-sm font-bold text-brand-600">{product.priceCoins.toLocaleString()} W-Coins</p>
          </div>
          {product.discount && product.discount.isActive && (
            <div className="flex items-center justify-between py-2 border-b border-border-color">
              <div>
                <p className="text-sm font-medium text-text-color">Active Discount</p>
                <p className="text-xs text-text-color-muted">{product.discount.label}</p>
              </div>
              <p className="text-sm font-bold text-success-600">
                {product.discount.type === 'percentage' ? `-${product.discount.value}%` : `-${product.discount.value}`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Purchases */}
      <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
        <h4 className="text-sm font-semibold text-text-color">Recent Purchases</h4>
        <div className="space-y-2">
          {recentPurchases.map((purchase, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-border-color last:border-0">
              <div>
                <p className="text-sm font-medium text-text-color">{purchase.username}</p>
                <p className="text-xs text-text-color-muted">{purchase.date}</p>
              </div>
              <p className="text-sm font-medium text-text-color">{purchase.price.toLocaleString()} W-C</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stock Changes (if limited) */}
      {product.inventoryType === 'limited' && (
        <div className="rounded-xl border border-border-color bg-surface-alt p-4 space-y-2">
          <h4 className="text-sm font-semibold text-text-color">Stock Level</h4>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-surface rounded-full h-4 overflow-hidden border border-border-color">
              <div
                className="bg-gradient-to-r from-success-500 to-success-600 h-full transition-all"
                style={{ width: `${((product.stockRemaining ?? 0) / (product.stockTotal ?? 1)) * 100}%` }}
              />
            </div>
            <span className="text-sm font-medium text-text-color">
              {product.stockRemaining ?? 0} / {product.stockTotal ?? 0}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
