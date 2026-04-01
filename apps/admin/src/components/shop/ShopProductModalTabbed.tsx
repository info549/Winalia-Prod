'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { FileText, DollarSign, Package, Image as ImageIcon, Settings, Gift, Percent } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import {
  shopItemTypeValues,
  shopStatusValues,
  shopRarityValues,
  shopInventoryTypeValues,
  shopDiscountTypeValues,
  shopPriceVisibilityValues,
} from '@/lib/validation/schemas';
import { shopCurrencies, shopConversionRates } from '@/config/features';
import type { ShopProduct, ShopAsset, ShopDiscount, ShopDiscountType, ShopPriceVisibility } from '@/types';

type TabKey = 'basic' | 'pricing' | 'inventory' | 'media' | 'advanced';

const TABS: { key: TabKey; label: string; icon: React.ElementType; gradient: string }[] = [
  { key: 'basic', label: 'Basic Info', icon: FileText, gradient: 'from-blue-500 to-blue-600' },
  { key: 'pricing', label: 'Pricing', icon: DollarSign, gradient: 'from-purple-500 to-purple-600' },
  { key: 'inventory', label: 'Inventory', icon: Package, gradient: 'from-orange-500 to-orange-600' },
  { key: 'media', label: 'Media & Preview', icon: ImageIcon, gradient: 'from-green-500 to-green-600' },
  { key: 'advanced', label: 'Advanced', icon: Settings, gradient: 'from-gray-500 to-gray-600' },
];

interface ShopProductModalTabbedProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting?: boolean;
}

const enabledCurrencies = shopCurrencies.filter(c => c.enabled);

function emptyDraft(): ShopProduct {
  const now = new Date().toISOString();
  return {
    id: `shop-${Date.now()}`,
    title: '',
    description: '',
    type: 'avatar',
    status: 'hidden',
    priceCoins: 0,
    currency: 'W-Coins',
    prices: enabledCurrencies.map(c => ({ currency: c.code, amount: 0 })),
    isFreePromo: false,
    priceVisibility: 'visible',
    inventoryType: 'unlimited',
    salesCount: 0,
    ownershipCount: 0,
    assets: [],
    isActive: false,
    createdAt: now,
    updatedAt: now,
    tags: [],
  };
}

export function ShopProductModalTabbed({
  isOpen,
  onClose,
  onSave,
  product,
  isSubmitting = false,
}: ShopProductModalTabbedProps) {
  const isEdit = !!product;
  const [activeTab, setActiveTab] = useState<TabKey>('basic');
  const [draft, setDraft] = useState<ShopProduct>(() => product ?? emptyDraft());
  const [errors, setErrors] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (isOpen) {
      setDraft(product ?? emptyDraft());
      setActiveTab('basic');
      setErrors({});
    }
  }, [isOpen, product]);

  const updateField = useCallback(<K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => {
    setDraft(prev => ({ ...prev, [key]: value, updatedAt: new Date().toISOString() }));
    setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
  }, []);

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {};
    if (!draft.title.trim()) e.title = 'Title is required';
    if (!draft.description.trim()) e.description = 'Description is required';
    if (!draft.isFreePromo) {
      const wc = draft.prices.find(p => p.currency === 'W-Coins');
      if (!wc || wc.amount <= 0) e.priceCoins = 'W-Coins price must be greater than 0';
    }
    if (draft.isFreePromo && (!draft.freePromoReason || !draft.freePromoReason.trim())) {
      e.freePromoReason = 'Reason is required for free promos';
    }
    if (draft.inventoryType === 'limited' && (!draft.stockTotal || draft.stockTotal <= 0)) {
      e.stockTotal = 'Stock total is required for limited inventory';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [draft]);

  const handleSave = useCallback(async () => {
    if (!validate()) {
      setActiveTab('basic');
      return;
    }
    const success = await onSave(draft);
    if (success) onClose();
  }, [validate, onSave, draft, onClose]);

  const handleAssetAdd = useCallback(() => {
    const newAsset: ShopAsset = {
      id: `asset-${Date.now()}`,
      productId: draft.id,
      url: '/images/placeholder.png',
      alt: `${draft.title} asset`,
      isPrimary: draft.assets.length === 0,
      uploadedAt: new Date().toISOString(),
    };
    updateField('assets', [...draft.assets, newAsset]);
  }, [draft, updateField]);

  const handleAssetRemove = useCallback((assetId: string) => {
    updateField('assets', draft.assets.filter(a => a.id !== assetId));
  }, [draft.assets, updateField]);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit: ${product?.title}` : 'New Product'}
      size="xl"
      footer={
        <div className="flex items-center justify-end gap-2 w-full">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
          >
            {isSubmitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      }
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
        {activeTab === 'basic' && (
          <BasicInfoTab draft={draft} updateField={updateField} errors={errors} />
        )}
        {activeTab === 'pricing' && (
          <PricingTab draft={draft} updateField={updateField} errors={errors} />
        )}
        {activeTab === 'inventory' && (
          <InventoryTab draft={draft} updateField={updateField} errors={errors} />
        )}
        {activeTab === 'media' && (
          <MediaTab draft={draft} updateField={updateField} onAssetAdd={handleAssetAdd} onAssetRemove={handleAssetRemove} />
        )}
        {activeTab === 'advanced' && (
          <AdvancedTab draft={draft} updateField={updateField} />
        )}
      </div>
    </ModalShell>
  );
}

/* ── Tab Components ──────────────────────────────────────────────── */

function BasicInfoTab({ draft, updateField, errors }: {
  draft: ShopProduct;
  updateField: <K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => void;
  errors: Record<string, string>;
}) {
  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";
  const lbl = "block text-sm font-medium text-text-color-secondary mb-1";

  return (
    <div className="space-y-4">
      <div>
        <label className={lbl}>Title <span className="text-error-500">*</span></label>
        <input
          type="text"
          value={draft.title}
          onChange={e => updateField('title', e.target.value)}
          className={inp}
          placeholder="Product title"
        />
        {errors.title && <p className="text-xs text-error-500 mt-1">{errors.title}</p>}
      </div>
      <div>
        <label className={lbl}>Description <span className="text-error-500">*</span></label>
        <textarea
          value={draft.description}
          onChange={e => updateField('description', e.target.value)}
          rows={4}
          className={`${inp} resize-none`}
          placeholder="Product description"
        />
        {errors.description && <p className="text-xs text-error-500 mt-1">{errors.description}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Type</label>
          <select
            value={draft.type}
            onChange={e => updateField('type', e.target.value as ShopProduct['type'])}
            className={inp}
          >
            {shopItemTypeValues.map(t => (
              <option key={t} value={t}>{t.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={lbl}>Status</label>
          <select
            value={draft.status}
            onChange={e => updateField('status', e.target.value as ShopProduct['status'])}
            className={inp}
          >
            {shopStatusValues.map(s => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={lbl}>Rarity (optional)</label>
          <select
            value={draft.rarity ?? ''}
            onChange={e => updateField('rarity', (e.target.value || undefined) as ShopProduct['rarity'])}
            className={inp}
          >
            <option value="">None</option>
            {shopRarityValues.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={lbl}>Collection (optional)</label>
          <input
            type="text"
            value={draft.collection ?? ''}
            onChange={e => updateField('collection', e.target.value || undefined)}
            className={inp}
            placeholder="e.g. Celebrities"
          />
        </div>
      </div>
    </div>
  );
}

function PricingTab({ draft, updateField, errors }: {
  draft: ShopProduct;
  updateField: <K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => void;
  errors: Record<string, string>;
}) {
  const [showDiscount, setShowDiscount] = useState(!!draft.discount);
  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";
  const lbl = "block text-sm font-medium text-text-color-secondary mb-1";

  const updatePrice = useCallback((currency: ShopProduct['currency'], amount: number) => {
    const next = draft.prices.map(p => p.currency === currency ? { ...p, amount } : p);
    if (!next.find(p => p.currency === currency)) next.push({ currency, amount });
    updateField('prices', next);
    if (currency === 'W-Coins') updateField('priceCoins', amount);
  }, [draft.prices, updateField]);

  const computeConversion = useCallback((baseAmount: number, toCurrency: string) => {
    const fromRate = shopConversionRates['W-Coins'] ?? 1;
    const toRate = shopConversionRates[toCurrency] ?? 1;
    return baseAmount * (toRate / fromRate);
  }, []);

  const wCoinsAmount = draft.prices.find(p => p.currency === 'W-Coins')?.amount ?? 0;

  const discountPreview = useMemo(() => {
    if (!draft.discount?.isActive) return null;
    const d = draft.discount;
    return enabledCurrencies.map(c => {
      const price = draft.prices.find(p => p.currency === c.code)?.amount ?? 0;
      const saving = d.type === 'percentage' ? price * (d.value / 100) : d.value;
      const final = Math.max(0, price - saving);
      return { currency: c, original: price, final, saving };
    });
  }, [draft.discount, draft.prices]);

  const updateDiscount = useCallback((patch: Partial<ShopDiscount>) => {
    const current: ShopDiscount = draft.discount ?? {
      id: `disc-${Date.now()}`, type: 'percentage', value: 0, label: '',
      startAt: new Date().toISOString(), endAt: new Date(Date.now() + 7 * 86400000).toISOString(), isActive: true,
    };
    updateField('discount', { ...current, ...patch });
  }, [draft.discount, updateField]);

  return (
    <div className="space-y-6">
      {/* Multi-currency price table */}
      <div>
        <h4 className="text-sm font-semibold text-text-color mb-3 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-brand-500" />Multi-Currency Prices
        </h4>
        <div className="rounded-lg border border-border-color overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-surface-alt">
              <tr>
                <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Currency</th>
                <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Amount</th>
                <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {enabledCurrencies.map(c => {
                const price = draft.prices.find(p => p.currency === c.code);
                const amount = price?.amount ?? 0;
                const isBase = c.code === 'W-Coins';
                const converted = isBase ? null : computeConversion(wCoinsAmount, c.code);
                return (
                  <tr key={c.code} className="border-t border-border-color">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.symbol}</span>
                        <div>
                          <p className="font-medium text-text-color">{c.code}</p>
                          <p className="text-xs text-text-color-muted">{c.label}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        type="number"
                        value={draft.isFreePromo ? 0 : (amount || '')}
                        onChange={e => updatePrice(c.code, Math.max(0, Number(e.target.value)))}
                        disabled={draft.isFreePromo}
                        min={0}
                        step={c.decimals > 0 ? Math.pow(10, -c.decimals) : 1}
                        className="w-32 rounded-lg border border-border-color bg-surface px-3 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none disabled:opacity-50 disabled:bg-surface-alt"
                      />
                    </td>
                    <td className="px-4 py-2.5 text-text-color-muted text-xs">
                      {isBase ? (
                        <span className="text-brand-600 font-medium">Base currency</span>
                      ) : (
                        <span>≈ {c.symbol}{converted?.toFixed(c.decimals)} from W-Coins</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {errors.priceCoins && <p className="text-xs text-error-500 mt-1">{errors.priceCoins}</p>}
      </div>

      {/* Free Promo Toggle */}
      <div className="rounded-lg border border-border-color p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-success-500" />
            <span className="text-sm font-semibold text-text-color">Mark as Free (Promo)</span>
          </div>
          <button
            type="button"
            onClick={() => updateField('isFreePromo', !draft.isFreePromo)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${draft.isFreePromo ? 'bg-success-500' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${draft.isFreePromo ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
        {draft.isFreePromo && (
          <div>
            <label className={lbl}>Reason <span className="text-error-500">*</span></label>
            <textarea
              value={draft.freePromoReason ?? ''}
              onChange={e => updateField('freePromoReason', e.target.value)}
              rows={2}
              className={`${inp} resize-none`}
              placeholder="e.g. Season 2 launch celebration"
            />
            {errors.freePromoReason && <p className="text-xs text-error-500 mt-1">{errors.freePromoReason}</p>}
          </div>
        )}
      </div>

      {/* Discount Configurator */}
      <div className="rounded-lg border border-border-color p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-semibold text-text-color">Discount</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (showDiscount) updateField('discount', undefined as unknown as ShopProduct['discount']);
              setShowDiscount(!showDiscount);
            }}
            className="text-xs font-medium text-brand-600 hover:text-brand-700"
          >
            {showDiscount ? 'Remove' : '+ Add Discount'}
          </button>
        </div>
        {showDiscount && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={lbl}>Type</label>
                <select
                  value={draft.discount?.type ?? 'percentage'}
                  onChange={e => updateDiscount({ type: e.target.value as ShopDiscountType })}
                  className={inp}
                >
                  {shopDiscountTypeValues.map(t => (
                    <option key={t} value={t}>{t === 'percentage' ? 'Percentage (%)' : 'Absolute (fixed)'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={lbl}>Value</label>
                <input
                  type="number"
                  value={draft.discount?.value ?? ''}
                  onChange={e => updateDiscount({ value: Math.max(0, Number(e.target.value)) })}
                  min={0}
                  max={draft.discount?.type === 'percentage' ? 100 : undefined}
                  className={inp}
                  placeholder={draft.discount?.type === 'percentage' ? '0–100' : 'Amount'}
                />
              </div>
            </div>
            <div>
              <label className={lbl}>Label</label>
              <input
                type="text"
                value={draft.discount?.label ?? ''}
                onChange={e => updateDiscount({ label: e.target.value })}
                className={inp}
                placeholder="e.g. Summer Sale"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={lbl}>Start</label>
                <input
                  type="datetime-local"
                  value={draft.discount?.startAt?.slice(0, 16) ?? ''}
                  onChange={e => updateDiscount({ startAt: e.target.value ? new Date(e.target.value).toISOString() : '' })}
                  className={inp}
                />
              </div>
              <div>
                <label className={lbl}>End</label>
                <input
                  type="datetime-local"
                  value={draft.discount?.endAt?.slice(0, 16) ?? ''}
                  onChange={e => updateDiscount({ endAt: e.target.value ? new Date(e.target.value).toISOString() : '' })}
                  className={inp}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateDiscount({ isActive: !draft.discount?.isActive })}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${draft.discount?.isActive ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}`}
              >
                <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${draft.discount?.isActive ? 'translate-x-4' : 'translate-x-0.5'}`} />
              </button>
              <span className="text-xs text-text-color-secondary">Active</span>
            </div>

            {discountPreview && draft.discount?.isActive && (
              <div className="rounded-lg bg-surface-alt p-3 space-y-1">
                <p className="text-xs font-medium text-text-color-secondary mb-1">Live Preview</p>
                {discountPreview.map(dp => (
                  <div key={dp.currency.code} className="flex items-center justify-between text-sm">
                    <span className="text-text-color-muted">{dp.currency.symbol} {dp.currency.code}</span>
                    <div className="flex items-center gap-2">
                      <span className="line-through text-text-color-muted">{dp.original.toLocaleString()}</span>
                      <span className="font-semibold text-success-600">{dp.final.toLocaleString()}</span>
                      <span className="text-xs text-brand-600">(-{dp.saving.toLocaleString()})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Price Visibility */}
      <div>
        <label className={lbl}>Price Visibility</label>
        <select
          value={draft.priceVisibility}
          onChange={e => updateField('priceVisibility', e.target.value as ShopPriceVisibility)}
          className={inp}
        >
          {shopPriceVisibilityValues.map(v => (
            <option key={v} value={v}>{v === 'visible' ? 'Visible to all' : v === 'hidden' ? 'Hidden' : 'Logged-in only'}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function InventoryTab({ draft, updateField, errors }: {
  draft: ShopProduct;
  updateField: <K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => void;
  errors: Record<string, string>;
}) {
  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";
  const lbl = "block text-sm font-medium text-text-color-secondary mb-1";

  return (
    <div className="space-y-4">
      <div>
        <label className={lbl}>Inventory Type</label>
        <select
          value={draft.inventoryType}
          onChange={e => updateField('inventoryType', e.target.value as ShopProduct['inventoryType'])}
          className={inp}
        >
          {shopInventoryTypeValues.map(v => (
            <option key={v} value={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</option>
          ))}
        </select>
      </div>
      {draft.inventoryType === 'limited' && (
        <>
          <div>
            <label className={lbl}>Total Stock <span className="text-error-500">*</span></label>
            <input
              type="number"
              value={draft.stockTotal ?? ''}
              onChange={e => updateField('stockTotal', e.target.value ? Number(e.target.value) : undefined)}
              className={inp}
              placeholder="100"
              min={1}
            />
            {errors.stockTotal && <p className="text-xs text-error-500 mt-1">{errors.stockTotal}</p>}
          </div>
          <div>
            <label className={lbl}>Remaining Stock</label>
            <input
              type="number"
              value={draft.stockRemaining ?? draft.stockTotal ?? ''}
              onChange={e => updateField('stockRemaining', e.target.value ? Number(e.target.value) : undefined)}
              className={inp}
              placeholder="Same as total"
              min={0}
            />
          </div>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-surface-alt">
            <input
              type="checkbox"
              checked={draft.autoDisableOnSellout ?? false}
              onChange={e => updateField('autoDisableOnSellout', e.target.checked)}
              className="w-4 h-4 rounded border-border-color text-brand-600 focus:ring-brand-500"
            />
            <label className="text-sm text-text-color">Auto-disable product when sold out</label>
          </div>
        </>
      )}
      <div className="rounded-lg border border-border-color p-4 bg-surface-alt">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-text-color-muted">Ownership Count</p>
            <p className="text-lg font-semibold text-text-color">{draft.ownershipCount}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Sales Count</p>
            <p className="text-lg font-semibold text-text-color">{draft.salesCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaTab({ draft, updateField, onAssetAdd, onAssetRemove }: {
  draft: ShopProduct;
  updateField: <K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => void;
  onAssetAdd: () => void;
  onAssetRemove: (id: string) => void;
}) {
  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";
  const lbl = "block text-sm font-medium text-text-color-secondary mb-1";

  return (
    <div className="space-y-4">
      <div>
        <label className={lbl}>Image URL</label>
        <input
          type="text"
          value={draft.imageUrl ?? ''}
          onChange={e => updateField('imageUrl', e.target.value || undefined)}
          className={inp}
          placeholder="https://example.com/image.png"
        />
      </div>
      
      {draft.type === 'name_color' && (
        <div>
          <label className={lbl}>Color (Hex)</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={draft.colorHex ?? '#000000'}
              onChange={e => updateField('colorHex', e.target.value)}
              className="w-12 h-10 rounded border border-border-color cursor-pointer"
            />
            <input
              type="text"
              value={draft.colorHex ?? ''}
              onChange={e => updateField('colorHex', e.target.value || undefined)}
              className={inp}
              placeholder="#FF5733"
            />
          </div>
        </div>
      )}

      {draft.type === 'name_effect' && (
        <>
          <div>
            <label className={lbl}>Effect Type</label>
            <input
              type="text"
              value={draft.effectType ?? ''}
              onChange={e => updateField('effectType', e.target.value || undefined)}
              className={inp}
              placeholder="e.g. glow, rainbow"
            />
          </div>
          <div>
            <label className={lbl}>Effect Color (Hex)</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={draft.effectColor ?? '#000000'}
                onChange={e => updateField('effectColor', e.target.value)}
                className="w-12 h-10 rounded border border-border-color cursor-pointer"
              />
              <input
                type="text"
                value={draft.effectColor ?? ''}
                onChange={e => updateField('effectColor', e.target.value || undefined)}
                className={inp}
                placeholder="#00FF00"
              />
            </div>
          </div>
        </>
      )}

      <div className="pt-4 border-t border-border-color">
        <h4 className="text-sm font-semibold text-text-color mb-3">Product Assets</h4>
        {draft.assets.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
            {draft.assets.map(asset => (
              <div key={asset.id} className="relative group rounded-lg border border-border-color bg-surface-alt p-2">
                <div className="aspect-square rounded bg-surface-hover flex items-center justify-center overflow-hidden">
                  <img src={asset.url} alt={asset.alt} className="max-w-full max-h-full object-contain" />
                </div>
                <p className="text-xs text-text-color-secondary mt-1 truncate">{asset.alt}</p>
                {asset.isPrimary && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[10px] font-medium rounded bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                    Primary
                  </span>
                )}
                <button
                  onClick={() => onAssetRemove(asset.id)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-error-100 text-error-600 dark:bg-error-900/30 dark:text-error-400 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
        <button
          onClick={onAssetAdd}
          className="w-full rounded-lg border-2 border-dashed border-border-color hover:border-brand-400 bg-surface-alt hover:bg-surface-hover py-8 text-sm text-text-color-secondary hover:text-brand-600 transition-colors"
        >
          + Add Asset (mock upload)
        </button>
      </div>
    </div>
  );
}

function AdvancedTab({ draft, updateField }: {
  draft: ShopProduct;
  updateField: <K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => void;
}) {
  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";
  const lbl = "block text-sm font-medium text-text-color-secondary mb-1";

  return (
    <div className="space-y-4">
      <div>
        <label className={lbl}>Tags (comma-separated)</label>
        <input
          type="text"
          value={draft.tags?.join(', ') ?? ''}
          onChange={e => updateField('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
          className={inp}
          placeholder="premium, limited, seasonal"
        />
      </div>
      <div>
        <label className={lbl}>Requires Ownership (Product ID)</label>
        <input
          type="text"
          value={draft.requiresOwnership ?? ''}
          onChange={e => updateField('requiresOwnership', e.target.value || undefined)}
          className={inp}
          placeholder="shop-123"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Rotation Start</label>
          <input
            type="datetime-local"
            value={draft.rotationStart?.slice(0, 16) ?? ''}
            onChange={e => updateField('rotationStart', e.target.value ? new Date(e.target.value).toISOString() : undefined)}
            className={inp}
          />
        </div>
        <div>
          <label className={lbl}>Rotation End</label>
          <input
            type="datetime-local"
            value={draft.rotationEnd?.slice(0, 16) ?? ''}
            onChange={e => updateField('rotationEnd', e.target.value ? new Date(e.target.value).toISOString() : undefined)}
            className={inp}
          />
        </div>
      </div>
      <div className="rounded-lg border border-border-color p-4 bg-surface-alt space-y-2">
        <h4 className="text-sm font-semibold text-text-color">Metadata</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-text-color-muted">Created At</p>
            <p className="text-text-color">{new Date(draft.createdAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Updated At</p>
            <p className="text-text-color">{new Date(draft.updatedAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-text-color-muted">Product ID</p>
            <p className="text-text-color font-mono text-xs">{draft.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
