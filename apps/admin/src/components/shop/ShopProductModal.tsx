'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { Check, AlertTriangle, Gift, Percent, DollarSign } from 'lucide-react';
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
import type { ShopProduct, ShopAsset, ShopPrice, ShopDiscount, ShopDiscountType, ShopPriceVisibility } from '@/types';

type WizardStep = 'details' | 'pricing' | 'inventory' | 'assets' | 'preview';
const STEPS: { key: WizardStep; label: string }[] = [
  { key: 'details', label: 'Details' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'assets', label: 'Assets' },
  { key: 'preview', label: 'Preview' },
];

interface ShopProductModalProps {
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

export function ShopProductModal({
  isOpen,
  onClose,
  onSave,
  product,
  isSubmitting = false,
}: ShopProductModalProps) {
  const isEdit = !!product;
  const [step, setStep] = useState<WizardStep>('details');
  const [draft, setDraft] = useState<ShopProduct>(() => product ?? emptyDraft());
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset when modal opens with new product
  React.useEffect(() => {
    if (isOpen) {
      setDraft(product ?? emptyDraft());
      setStep('details');
      setErrors({});
    }
  }, [isOpen, product]);

  const stepIndex = STEPS.findIndex(s => s.key === step);

  const updateField = useCallback(<K extends keyof ShopProduct>(key: K, value: ShopProduct[K]) => {
    setDraft(prev => ({ ...prev, [key]: value, updatedAt: new Date().toISOString() }));
    setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
  }, []);

  const validateStep = useCallback((): boolean => {
    const e: Record<string, string> = {};
    if (step === 'details') {
      if (!draft.title.trim()) e.title = 'Title is required';
      if (!draft.description.trim()) e.description = 'Description is required';
    }
    if (step === 'pricing') {
      if (!draft.isFreePromo) {
        const wc = draft.prices.find(p => p.currency === 'W-Coins');
        if (!wc || wc.amount <= 0) e.priceCoins = 'W-Coins price must be greater than 0';
      }
      if (draft.isFreePromo && (!draft.freePromoReason || !draft.freePromoReason.trim())) {
        e.freePromoReason = 'Reason is required for free promos';
      }
    }
    if (step === 'inventory') {
      if (draft.inventoryType === 'limited' && (!draft.stockTotal || draft.stockTotal <= 0)) {
        e.stockTotal = 'Stock total is required for limited inventory';
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [step, draft]);

  const goNext = useCallback(() => {
    if (!validateStep()) return;
    const idx = stepIndex + 1;
    if (idx < STEPS.length) setStep(STEPS[idx].key);
  }, [validateStep, stepIndex]);

  const goPrev = useCallback(() => {
    const idx = stepIndex - 1;
    if (idx >= 0) setStep(STEPS[idx].key);
  }, [stepIndex]);

  const handleSave = useCallback(async () => {
    if (!validateStep()) return;
    const success = await onSave(draft);
    if (success) onClose();
  }, [validateStep, onSave, draft, onClose]);

  // Mock asset upload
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
      description={`Step ${stepIndex + 1} of ${STEPS.length}: ${STEPS[stepIndex]?.label}`}
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <button
            onClick={goPrev}
            disabled={stepIndex === 0}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
            >
              Cancel
            </button>
            {stepIndex < STEPS.length - 1 ? (
              <button
                onClick={goNext}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
              >
                {isSubmitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Product'}
              </button>
            )}
          </div>
        </div>
      }
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {STEPS.map((s, i) => (
          <button
            key={s.key}
            onClick={() => { if (i < stepIndex) setStep(s.key); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              i === stepIndex
                ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                : i < stepIndex
                ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300 cursor-pointer'
                : 'bg-surface-alt text-text-color-muted'
            }`}
          >
            {i < stepIndex && <Check className="w-3 h-3" />}
            {s.label}
          </button>
        ))}
      </div>

      {/* Step content */}
      {step === 'details' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color-secondary mb-1">Title</label>
            <input
              type="text"
              value={draft.title}
              onChange={e => updateField('title', e.target.value)}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              placeholder="Product title"
            />
            {errors.title && <p className="text-xs text-error-500 mt-1">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-color-secondary mb-1">Description</label>
            <textarea
              value={draft.description}
              onChange={e => updateField('description', e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
              placeholder="Product description"
            />
            {errors.description && <p className="text-xs text-error-500 mt-1">{errors.description}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Type</label>
              <select
                value={draft.type}
                onChange={e => updateField('type', e.target.value as ShopProduct['type'])}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              >
                {shopItemTypeValues.map(t => (
                  <option key={t} value={t}>{t.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Status</label>
              <select
                value={draft.status}
                onChange={e => updateField('status', e.target.value as ShopProduct['status'])}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              >
                {shopStatusValues.map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Rarity</label>
              <select
                value={draft.rarity ?? ''}
                onChange={e => updateField('rarity', (e.target.value || undefined) as ShopProduct['rarity'])}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              >
                <option value="">None</option>
                {shopRarityValues.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Collection</label>
              <input
                type="text"
                value={draft.collection ?? ''}
                onChange={e => updateField('collection', e.target.value || undefined)}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
                placeholder="e.g. Celebrities"
              />
            </div>
          </div>
        </div>
      )}

      {step === 'pricing' && <PricingStep draft={draft} updateField={updateField} errors={errors} />}

      {step === 'inventory' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color-secondary mb-1">Inventory Type</label>
            <select
              value={draft.inventoryType}
              onChange={e => updateField('inventoryType', e.target.value as ShopProduct['inventoryType'])}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
            >
              {shopInventoryTypeValues.map(v => (
                <option key={v} value={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</option>
              ))}
            </select>
          </div>
          {draft.inventoryType === 'limited' && (
            <>
              <div>
                <label className="block text-sm font-medium text-text-color-secondary mb-1">Total Stock</label>
                <input
                  type="number"
                  value={draft.stockTotal ?? ''}
                  onChange={e => updateField('stockTotal', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
                  placeholder="100"
                  min={1}
                />
                {errors.stockTotal && <p className="text-xs text-error-500 mt-1">{errors.stockTotal}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-color-secondary mb-1">Remaining Stock</label>
                <input
                  type="number"
                  value={draft.stockRemaining ?? draft.stockTotal ?? ''}
                  onChange={e => updateField('stockRemaining', e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
                  placeholder="Same as total"
                  min={0}
                />
              </div>
            </>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Rotation Start</label>
              <input
                type="datetime-local"
                value={draft.rotationStart?.slice(0, 16) ?? ''}
                onChange={e => updateField('rotationStart', e.target.value ? new Date(e.target.value).toISOString() : undefined)}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color-secondary mb-1">Rotation End</label>
              <input
                type="datetime-local"
                value={draft.rotationEnd?.slice(0, 16) ?? ''}
                onChange={e => updateField('rotationEnd', e.target.value ? new Date(e.target.value).toISOString() : undefined)}
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {step === 'assets' && (
        <div className="space-y-4">
          <p className="text-sm text-text-color-secondary">
            Upload product images and assets. The first asset is used as the primary thumbnail.
          </p>
          {draft.assets.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {draft.assets.map(asset => (
                <div key={asset.id} className="relative group rounded-lg border border-border-color bg-surface-alt p-2">
                  <div className="aspect-square rounded bg-surface-hover flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset.url} alt={asset.alt} className="max-w-full max-h-full object-contain" />
                  </div>
                  <p className="text-xs text-text-color-secondary mt-1 truncate">{asset.alt}</p>
                  {asset.isPrimary && (
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[10px] font-medium rounded bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                      Primary
                    </span>
                  )}
                  <button
                    onClick={() => handleAssetRemove(asset.id)}
                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-error-100 text-error-600 dark:bg-error-900/30 dark:text-error-400 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Remove ${asset.alt}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={handleAssetAdd}
            className="w-full rounded-lg border-2 border-dashed border-border-color hover:border-brand-400 bg-surface-alt hover:bg-surface-hover py-8 text-sm text-text-color-secondary hover:text-brand-600 transition-colors"
          >
            + Add Asset (mock upload)
          </button>
        </div>
      )}

      {step === 'preview' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border-color bg-surface-alt p-5">
            <div className="flex items-start gap-4">
              {draft.imageUrl || draft.assets[0]?.url ? (
                <div className="w-20 h-20 rounded-lg bg-surface-hover overflow-hidden flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={draft.imageUrl ?? draft.assets[0]?.url}
                    alt={draft.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-lg bg-surface-hover flex-shrink-0 flex items-center justify-center text-text-color-muted text-xs">
                  No image
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-text-color">{draft.title || 'Untitled'}</h3>
                <p className="text-sm text-text-color-secondary mt-0.5">{draft.description || 'No description'}</p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                    {draft.type.replace(/_/g, ' ')}
                  </span>
                  {draft.rarity && (
                    <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300">
                      {draft.rarity}
                    </span>
                  )}
                  <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${
                    draft.status === 'active' ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
                    : draft.status === 'hidden' ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    : draft.status === 'upcoming' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300'
                  }`}>
                    {draft.status}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-border-color">
              <div>
                <p className="text-xs text-text-color-muted">Prices</p>
                {draft.isFreePromo ? (
                  <p className="text-sm font-semibold text-success-600">FREE (Promo)</p>
                ) : (
                  <div className="space-y-0.5">
                    {draft.prices.map(p => {
                      const cfg = enabledCurrencies.find(c => c.code === p.currency);
                      return <p key={p.currency} className="text-sm font-semibold text-text-color">{cfg?.symbol}{p.amount.toLocaleString()} {p.currency}</p>;
                    })}
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs text-text-color-muted">Inventory</p>
                <p className="text-sm font-semibold text-text-color">
                  {draft.inventoryType === 'limited' ? `${draft.stockRemaining ?? draft.stockTotal ?? 0} / ${draft.stockTotal ?? 0}` : 'Unlimited'}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-color-muted">Collection</p>
                <p className="text-sm font-semibold text-text-color">{draft.collection || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-text-color-muted">Assets</p>
                <p className="text-sm font-semibold text-text-color">{draft.assets.length}</p>
              </div>
            </div>
            {draft.discount?.isActive && (
              <div className="mt-3 rounded-lg bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 p-3 text-xs text-brand-700 dark:text-brand-300">
                <strong>Discount:</strong> {draft.discount.label} — {draft.discount.type === 'percentage' ? `${draft.discount.value}%` : `${draft.discount.value} off`}
              </div>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* ── Pricing Step ──────────────────────────────────────────────────── */

function PricingStep({ draft, updateField, errors }: {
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
      {/* ── Multi-currency price table ── */}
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
                        className={`w-32 rounded-lg border border-border-color bg-surface px-3 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none disabled:opacity-50 disabled:bg-surface-alt`}
                        aria-label={`Price in ${c.code}`}
                        aria-describedby={isBase ? 'base-currency-hint' : undefined}
                      />
                    </td>
                    <td className="px-4 py-2.5 text-text-color-muted text-xs">
                      {isBase ? (
                        <span id="base-currency-hint" className="text-brand-600 font-medium">Base currency</span>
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

      {/* ── Free Promo Toggle ── */}
      <div className="rounded-lg border border-border-color p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-success-500" />
            <span className="text-sm font-semibold text-text-color">Mark as Free (Promo)</span>
          </div>
          <button
            type="button"
            onClick={() => updateField('isFreePromo', !draft.isFreePromo)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 ${draft.isFreePromo ? 'bg-success-500' : 'bg-gray-300 dark:bg-gray-600'}`}
            role="switch"
            aria-checked={draft.isFreePromo}
            aria-label="Toggle free promo"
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
              aria-required="true"
            />
            {errors.freePromoReason && <p className="text-xs text-error-500 mt-1">{errors.freePromoReason}</p>}
          </div>
        )}
      </div>

      {/* ── Discount Configurator ── */}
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
                  aria-label="Discount type"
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
                  aria-label="Discount value"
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
                aria-label="Discount label"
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
                  aria-label="Discount start date"
                />
              </div>
              <div>
                <label className={lbl}>End</label>
                <input
                  type="datetime-local"
                  value={draft.discount?.endAt?.slice(0, 16) ?? ''}
                  onChange={e => updateDiscount({ endAt: e.target.value ? new Date(e.target.value).toISOString() : '' })}
                  className={inp}
                  aria-label="Discount end date"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateDiscount({ isActive: !draft.discount?.isActive })}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${draft.discount?.isActive ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                role="switch"
                aria-checked={draft.discount?.isActive ?? false}
                aria-label="Toggle discount active"
              >
                <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${draft.discount?.isActive ? 'translate-x-4' : 'translate-x-0.5'}`} />
              </button>
              <span className="text-xs text-text-color-secondary">Active</span>
            </div>

            {/* Live preview */}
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

      {/* ── Price Visibility ── */}
      <div>
        <label className={lbl}>Price Visibility</label>
        <select
          value={draft.priceVisibility}
          onChange={e => updateField('priceVisibility', e.target.value as ShopPriceVisibility)}
          className={inp}
          aria-label="Price visibility"
        >
          {shopPriceVisibilityValues.map(v => (
            <option key={v} value={v}>{v === 'visible' ? 'Visible to all' : v === 'hidden' ? 'Hidden' : 'Logged-in only'}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
