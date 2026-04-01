'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Minus, Search, Gift, ShieldOff, Send } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct, ShopOwnership } from '@/types';

export function AdjustModal({ isOpen, onClose, product, onAdjust, onRestock, busy }: {
  isOpen: boolean; onClose: () => void; product: ShopProduct | null;
  onAdjust: (id: string, d: number) => Promise<boolean>;
  onRestock: (id: string, s: number) => Promise<boolean>; busy: boolean;
}) {
  const [mode, setMode] = useState<'adjust'|'restock'>('adjust');
  const [delta, setDelta] = useState(0);
  const [rv, setRv] = useState(0);
  React.useEffect(() => { if (isOpen && product) { setMode('adjust'); setDelta(0); setRv(product.stockRemaining ?? 0); } }, [isOpen, product]);
  if (!product) return null;
  const rem = product.stockRemaining ?? 0, tot = product.stockTotal ?? 0;
  const preview = mode === 'adjust' ? Math.max(0, rem + delta) : rv;
  const submit = async () => { const ok = mode === 'adjust' ? (delta !== 0 && await onAdjust(product.id, delta)) : await onRestock(product.id, rv); if (ok) onClose(); };
  const btn = "px-4 py-2 text-sm font-medium rounded-lg";
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={`Stock: ${product.title}`} size="sm" footer={
      <div className="flex items-center justify-end gap-2 w-full">
        <button onClick={onClose} className={`${btn} border border-border-color text-text-color-secondary hover:bg-surface-hover`}>Cancel</button>
        <button onClick={submit} disabled={busy||(mode==='adjust'&&delta===0)} className={`${btn} bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50`}>{busy?'Saving…':mode==='adjust'?'Apply':'Restock'}</button>
      </div>
    }>
      <div className="space-y-4">
        <div className="flex rounded-lg border border-border-color overflow-hidden">
          {(['adjust','restock'] as const).map(m=>(
            <button key={m} onClick={()=>setMode(m)} className={`flex-1 px-3 py-2 text-sm font-medium capitalize ${mode===m?'bg-brand-600 text-white':'bg-surface text-text-color-secondary hover:bg-surface-hover'}`}>{m}</button>
          ))}
        </div>
        <div className="rounded-lg bg-surface-alt p-3 text-sm space-y-1">
          <div className="flex justify-between"><span className="text-text-color-secondary">Current</span><span className="font-medium">{rem}/{tot}</span></div>
          <div className="flex justify-between"><span className="text-text-color-secondary">After</span><span className="font-semibold text-brand-600">{preview}</span></div>
        </div>
        {mode==='adjust'?(
          <div className="flex items-center gap-2">
            <button onClick={()=>setDelta(d=>d-1)} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-border-color hover:bg-surface-hover" aria-label="Decrease"><Minus className="w-4 h-4"/></button>
            <input type="number" value={delta} onChange={e=>setDelta(parseInt(e.target.value)||0)} className="flex-1 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-center focus:border-brand-500 outline-none"/>
            <button onClick={()=>setDelta(d=>d+1)} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-border-color hover:bg-surface-hover" aria-label="Increase"><Plus className="w-4 h-4"/></button>
          </div>
        ):(
          <input type="number" min={0} value={rv} onChange={e=>setRv(Math.max(0,parseInt(e.target.value)||0))} className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm focus:border-brand-500 outline-none"/>
        )}
        {preview===0&&product.autoDisableOnSellout&&(
          <div className="rounded-lg bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 p-3 text-xs text-warning-700 dark:text-warning-300"><strong>Auto-disable ON.</strong> Product hidden at 0 stock.</div>
        )}
      </div>
    </ModalShell>
  );
}

export function OwnersModal({ isOpen, onClose, product, ownerships, onRevoke, onResend, busy }: {
  isOpen: boolean; onClose: () => void; product: ShopProduct | null;
  ownerships: ShopOwnership[]; onRevoke: (id: string) => Promise<boolean>;
  onResend: (id: string) => Promise<boolean>; busy: boolean;
}) {
  const [search, setSearch] = useState('');
  const [gf, setGf] = useState<'all'|'gifted'|'purchased'>('all');
  const [rc, setRc] = useState<ShopOwnership|null>(null);
  React.useEffect(() => { if (isOpen) { setSearch(''); setGf('all'); setRc(null); } }, [isOpen]);
  const filtered = useMemo(() => ownerships.filter(o => {
    const q = search.toLowerCase();
    return (!q||o.username.toLowerCase().includes(q)||o.userId.toLowerCase().includes(q))&&(gf==='all'||(gf==='gifted'?o.gifted:!o.gifted));
  }), [ownerships, search, gf]);
  if (!product) return null;
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={`Owners: ${product.title}`} size="lg" footer={
      <div className="flex items-center justify-between w-full">
        <span className="text-sm text-text-color-secondary">{filtered.length} of {ownerships.length}</span>
        <button onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover">Close</button>
      </div>
    }>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted"/>
            <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search username…" className="w-full pl-9 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm placeholder:text-text-color-muted focus:border-brand-500 outline-none"/>
          </div>
          <select value={gf} onChange={e=>setGf(e.target.value as typeof gf)} className="rounded-lg border border-border-color bg-surface px-3 py-2 text-sm focus:border-brand-500 outline-none">
            <option value="all">All</option><option value="purchased">Purchased</option><option value="gifted">Gifted</option>
          </select>
        </div>
        <div className="max-h-[400px] overflow-y-auto rounded-lg border border-border-color">
          <table className="w-full text-sm"><thead className="bg-surface-alt sticky top-0"><tr>
            <th className="text-left px-4 py-2 font-medium text-text-color-secondary">User</th>
            <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Date</th>
            <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Type</th>
            <th className="text-left px-4 py-2 font-medium text-text-color-secondary">Expires</th>
            <th className="text-right px-4 py-2 font-medium text-text-color-secondary">Actions</th>
          </tr></thead><tbody>{filtered.length===0?(
            <tr><td colSpan={5} className="px-4 py-8 text-center text-text-color-secondary">No owners found.</td></tr>
          ):filtered.map(o=>(
            <tr key={o.id} className="border-t border-border-color hover:bg-surface-hover">
              <td className="px-4 py-2.5"><p className="font-medium text-text-color">{o.username}</p><p className="text-xs text-text-color-muted">{o.userId}</p></td>
              <td className="px-4 py-2.5 text-text-color-secondary">{new Date(o.purchasedAt).toLocaleDateString()}</td>
              <td className="px-4 py-2.5">{o.gifted?<span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"><Gift className="w-3 h-3"/>Gifted</span>:<span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">Purchased</span>}</td>
              <td className="px-4 py-2.5 text-text-color-secondary text-xs">{o.expiresAt?new Date(o.expiresAt).toLocaleDateString():'—'}</td>
              <td className="px-4 py-2.5 text-right"><div className="flex items-center justify-end gap-1">
                <button onClick={()=>onResend(o.id)} disabled={busy} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20" aria-label="Resend"><Send className="w-3.5 h-3.5"/></button>
                <button onClick={()=>setRc(o)} disabled={busy} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20" aria-label="Revoke"><ShieldOff className="w-3.5 h-3.5"/></button>
              </div></td>
            </tr>
          ))}</tbody></table>
        </div>
      </div>
      {rc&&(
        <div className="absolute inset-0 bg-surface/95 flex items-center justify-center rounded-2xl p-6">
          <div className="text-center space-y-4 max-w-sm">
            <ShieldOff className="w-10 h-10 text-error-500 mx-auto"/>
            <h4 className="text-lg font-semibold text-text-color">Revoke Ownership</h4>
            <p className="text-sm text-text-color-secondary">Revoke <strong>{rc.productName}</strong> from <strong>{rc.username}</strong>?</p>
            <div className="flex items-center justify-center gap-3">
              <button onClick={()=>setRc(null)} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover">Cancel</button>
              <button onClick={async()=>{await onRevoke(rc.id);setRc(null);}} disabled={busy} className="px-4 py-2 text-sm font-medium rounded-lg bg-error-600 text-white hover:bg-error-700 disabled:opacity-50">{busy?'Revoking…':'Revoke'}</button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
