"use client";

import React, { useCallback, useMemo, useState } from 'react';
import { X, Search, Link2, Image as ImageIcon, RefreshCw, ChevronDown, ChevronUp, AlertTriangle, CheckCircle } from 'lucide-react';
import SocialPreview from './SocialPreview';
import {
  SEO_LIMITS, SLUG_REGEX, SITE_BASE_URL,
  validateSlug, validateMetaTitle, validateMetaDescription, validateCanonicalUrl,
  generateSlug, buildCanonicalUrl,
} from '@/lib/blog/seoValidation';
import type { SeoFieldError } from '@/lib/blog/seoValidation';
import type { ArticleEditorState } from './hooks/useArticleEditor';

interface SeoSectionProps {
  state: ArticleEditorState;
  updateField: <K extends keyof ArticleEditorState>(field: K, value: ArticleEditorState[K]) => void;
  markSlugManual: () => void;
  resetSlugAuto: () => void;
  isSlugManual: React.MutableRefObject<boolean>;
  onOgImageSelect?: () => void;
}

export default function SeoSection({ state, updateField, markSlugManual, resetSlugAuto, isSlugManual, onOgImageSelect }: SeoSectionProps) {
  const [expanded, setExpanded] = useState(true);

  // ── Validation ──
  const errors = useMemo((): SeoFieldError[] => {
    const e: SeoFieldError[] = [];
    const s = validateSlug(state.slug); if (s) e.push(s);
    const t = validateMetaTitle(state.metaTitle); if (t) e.push(t);
    const d = validateMetaDescription(state.metaDescription); if (d) e.push(d);
    const c = validateCanonicalUrl(state.canonicalUrl); if (c) e.push(c);
    return e;
  }, [state.slug, state.metaTitle, state.metaDescription, state.canonicalUrl]);

  const errMap = useMemo(() => {
    const m: Record<string, SeoFieldError> = {};
    for (const e of errors) m[e.field] = e;
    return m;
  }, [errors]);

  const hasErrors = errors.some((e) => e.severity === 'error');
  const hasWarnings = errors.some((e) => e.severity === 'warning');

  // ── Slug handlers ──
  const handleSlugChange = useCallback((val: string) => {
    markSlugManual();
    updateField('slug', val.toLowerCase().replace(/[^a-z0-9-]/g, ''));
  }, [markSlugManual, updateField]);

  const handleSlugReset = useCallback(() => {
    resetSlugAuto();
    const auto = generateSlug(state.title);
    updateField('slug', auto);
    updateField('canonicalUrl', buildCanonicalUrl(auto));
  }, [resetSlugAuto, state.title, updateField]);

  // ── Canonical auto-fill ──
  const handleCanonicalAutoFill = useCallback(() => {
    updateField('canonicalUrl', buildCanonicalUrl(state.slug));
  }, [state.slug, updateField]);

  // ── Keywords ──
  const handleKeywordAdd = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const input = e.currentTarget;
      const kw = input.value.trim().toLowerCase().replace(/,/g, '');
      if (kw && !state.keywords.includes(kw) && state.keywords.length < SEO_LIMITS.keywords.max) {
        updateField('keywords', [...state.keywords, kw]);
      }
      input.value = '';
    }
  }, [state.keywords, updateField]);

  const handleKeywordRemove = useCallback((kw: string) => {
    updateField('keywords', state.keywords.filter((k) => k !== kw));
  }, [state.keywords, updateField]);

  // ── Social preview resolved values ──
  const ogTitle = state.socialPreviewTitle || state.metaTitle || state.title;
  const ogDesc = state.socialPreviewDescription || state.metaDescription || state.excerpt;
  const ogImage = state.socialPreviewImageUrl || state.ogImageUrl || state.coverImageUrl;

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-brand-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">SEO & Metadata</h3>
          {hasErrors && <span className="flex items-center gap-1 text-[10px] font-medium text-error-500"><AlertTriangle className="w-3 h-3" />{errors.filter((e) => e.severity === 'error').length}</span>}
          {!hasErrors && hasWarnings && <span className="flex items-center gap-1 text-[10px] font-medium text-warning-500"><AlertTriangle className="w-3 h-3" />{errors.filter((e) => e.severity === 'warning').length}</span>}
          {!hasErrors && !hasWarnings && state.metaTitle && <CheckCircle className="w-3.5 h-3.5 text-success-500" />}
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-gray-100 dark:border-gray-800 pt-4">
          {/* Slug */}
          <FieldGroup label="URL Slug" helper={`${SITE_BASE_URL}/${state.slug || '...'}`} error={errMap.slug}>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={state.slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                placeholder="article-url-slug"
                className={`flex-1 ${inputCls(errMap.slug)}`}
                aria-label="URL slug"
              />
              {isSlugManual.current && (
                <button type="button" onClick={handleSlugReset} className="flex-shrink-0 w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-brand-500 hover:border-brand-400 transition-colors" aria-label="Reset slug to auto-generated" title="Reset to auto-generated">
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </FieldGroup>

          {/* Meta Title */}
          <FieldGroup label="Meta Title" helper={`${state.metaTitle.length}/${SEO_LIMITS.metaTitle.max} characters (recommended ${SEO_LIMITS.metaTitle.min}–${SEO_LIMITS.metaTitle.max})`} error={errMap.metaTitle}>
            <input
              type="text"
              value={state.metaTitle}
              onChange={(e) => updateField('metaTitle', e.target.value)}
              placeholder={state.title || 'Enter meta title...'}
              className={inputCls(errMap.metaTitle)}
              aria-label="Meta title"
            />
            <LengthBar current={state.metaTitle.length} min={SEO_LIMITS.metaTitle.min} max={SEO_LIMITS.metaTitle.max} />
          </FieldGroup>

          {/* Meta Description */}
          <FieldGroup label="Meta Description" helper={`${state.metaDescription.length}/${SEO_LIMITS.metaDescription.max} characters (recommended ${SEO_LIMITS.metaDescription.min}–${SEO_LIMITS.metaDescription.max})`} error={errMap.metaDescription}>
            <textarea
              value={state.metaDescription}
              onChange={(e) => updateField('metaDescription', e.target.value)}
              placeholder={state.excerpt || 'Enter meta description...'}
              rows={2}
              className={`resize-none ${inputCls(errMap.metaDescription)}`}
              aria-label="Meta description"
            />
            <LengthBar current={state.metaDescription.length} min={SEO_LIMITS.metaDescription.min} max={SEO_LIMITS.metaDescription.max} />
          </FieldGroup>

          {/* Keywords */}
          <FieldGroup label="Keywords" helper={`${state.keywords.length}/${SEO_LIMITS.keywords.max} keywords`}>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {state.keywords.map((kw) => (
                <span key={kw} className="inline-flex items-center gap-1 rounded-full bg-brand-50 dark:bg-brand-500/10 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:text-brand-300">
                  {kw}
                  <button type="button" onClick={() => handleKeywordRemove(kw)} className="w-3.5 h-3.5 rounded-full inline-flex items-center justify-center hover:bg-brand-100 dark:hover:bg-brand-500/20" aria-label={`Remove keyword ${kw}`}><X className="w-2.5 h-2.5" /></button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder={state.keywords.length >= SEO_LIMITS.keywords.max ? 'Max keywords reached' : 'Add keyword and press Enter...'}
              onKeyDown={handleKeywordAdd}
              disabled={state.keywords.length >= SEO_LIMITS.keywords.max}
              className={inputCls()}
              aria-label="Add keyword"
            />
          </FieldGroup>

          {/* Canonical URL */}
          <FieldGroup label="Canonical URL" helper="The preferred URL for this page. Leave empty to use default." error={errMap.canonicalUrl}>
            <div className="flex gap-1.5">
              <div className="relative flex-1">
                <Link2 className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                <input
                  type="url"
                  value={state.canonicalUrl}
                  onChange={(e) => updateField('canonicalUrl', e.target.value)}
                  placeholder="https://winalia.com/blog/..."
                  className={`pl-8 ${inputCls(errMap.canonicalUrl)}`}
                  aria-label="Canonical URL"
                />
              </div>
              <button type="button" onClick={handleCanonicalAutoFill} className="flex-shrink-0 w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-brand-500 hover:border-brand-400 transition-colors" aria-label="Auto-fill canonical URL from slug" title="Auto-fill from slug">
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </FieldGroup>

          {/* OG Image */}
          <FieldGroup label="OG Image" helper="Required for publishing. Used in social media shares.">
            {state.ogImageUrl ? (
              <div className="relative group rounded-lg overflow-hidden">
                <img src={state.ogImageUrl} alt="OG" className="w-full h-28 object-cover" />
                <button type="button" onClick={() => updateField('ogImageUrl', '')} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove OG image"><X className="w-3.5 h-3.5" /></button>
              </div>
            ) : (
              <button type="button" onClick={onOgImageSelect} className="w-full h-20 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 flex items-center justify-center gap-2 text-gray-400 hover:border-brand-500 hover:text-brand-500 transition-colors">
                <ImageIcon className="w-4 h-4" />
                <span className="text-xs font-medium">Select OG image</span>
              </button>
            )}
          </FieldGroup>

          {/* Social Preview */}
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Social Preview</p>
            <SocialPreview title={ogTitle} description={ogDesc} imageUrl={ogImage} />
          </div>

          {/* Social Preview Overrides (collapsed) */}
          <SocialOverrides state={state} updateField={updateField} />
        </div>
      )}
    </div>
  );
}

/* ── Sub-components ── */

function FieldGroup({ label, helper, error, children }: { label: string; helper?: string; error?: SeoFieldError; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      {children}
      {error && (
        <p className={`text-[11px] mt-1 flex items-center gap-1 ${error.severity === 'error' ? 'text-error-500' : 'text-warning-500'}`}>
          <AlertTriangle className="w-3 h-3 flex-shrink-0" />{error.message}
        </p>
      )}
      {helper && !error && <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">{helper}</p>}
    </div>
  );
}

function LengthBar({ current, min, max }: { current: number; min: number; max: number }) {
  const pct = Math.min((current / max) * 100, 100);
  const color = current === 0 ? 'bg-gray-200 dark:bg-gray-700' : current < min ? 'bg-warning-400' : current <= max ? 'bg-success-400' : 'bg-error-400';
  return (
    <div className="mt-1.5 h-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function SocialOverrides({ state, updateField }: { state: ArticleEditorState; updateField: SeoSectionProps['updateField'] }) {
  const [open, setOpen] = useState(false);
  const hasOverrides = !!(state.socialPreviewTitle || state.socialPreviewDescription || state.socialPreviewImageUrl);

  return (
    <div>
      <button type="button" onClick={() => setOpen((p) => !p)} className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1">
        {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        Social overrides {hasOverrides && <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />}
      </button>
      {open && (
        <div className="mt-2 space-y-3 pl-2 border-l-2 border-gray-100 dark:border-gray-800">
          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">Social Title</label>
            <input type="text" value={state.socialPreviewTitle} onChange={(e) => updateField('socialPreviewTitle', e.target.value)} placeholder={state.metaTitle || state.title || 'Same as meta title'} className={inputCls()} aria-label="Social preview title override" />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">Social Description</label>
            <input type="text" value={state.socialPreviewDescription} onChange={(e) => updateField('socialPreviewDescription', e.target.value)} placeholder={state.metaDescription || state.excerpt || 'Same as meta description'} className={inputCls()} aria-label="Social preview description override" />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">Social Image URL</label>
            <input type="url" value={state.socialPreviewImageUrl} onChange={(e) => updateField('socialPreviewImageUrl', e.target.value)} placeholder={state.ogImageUrl || 'Same as OG image'} className={inputCls()} aria-label="Social preview image override" />
          </div>
        </div>
      )}
    </div>
  );
}

function inputCls(error?: SeoFieldError): string {
  const base = 'w-full rounded-lg border bg-transparent px-3 py-2 text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-colors';
  if (!error) return `${base} border-gray-200 dark:border-gray-700 focus:border-brand-500`;
  if (error.severity === 'error') return `${base} border-error-300 dark:border-error-500/50 focus:border-error-500`;
  return `${base} border-warning-300 dark:border-warning-500/50 focus:border-warning-500`;
}
