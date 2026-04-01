"use client";

import React, { useState, useRef, useCallback } from "react";
import { X, Sparkles, Loader2, Copy, Check, ArrowDownToLine } from "lucide-react";
import { useModalFocusTrap } from "@/hooks/ui/useModalFocusTrap";
import { useEscapeKey } from "@/hooks/ui/useEscapeKey";
import { simulateApi } from "@/lib/mockApi";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (text: string) => void;
  articleContent?: string;
  articleTitle?: string;
}

interface Suggestion { id: string; prompt: string; text: string; timestamp: string; }

const MOCK: Record<string, string> = {
  intro: "Here's a compelling introduction that hooks the reader immediately:\n\nIn an era where digital experiences define how we connect, compete, and create, understanding the fundamentals has never been more critical. Whether you're a seasoned veteran or just getting started, this guide will transform how you approach the challenge.",
  conclusion: "To wrap up effectively:\n\nThe journey doesn't end here. Armed with these insights, you're now equipped to make informed decisions that drive real results. Start with one strategy, master it, and build from there.",
  improve: "Consider this refined version:\n\nThe key to success lies not in working harder, but in working smarter. By leveraging proven frameworks and data-driven approaches, teams can achieve remarkable outcomes with less effort.",
  shorten: "Here's a more concise version:\n\nFocus on what matters most. Cut the fluff, lead with value, and let your expertise speak through clear, actionable insights.",
  expand: "Here's an expanded version:\n\nLet's break it down into three key areas:\n\nFirst, the foundational principles. Second, the advanced techniques that separate good from great. Finally, the common pitfalls to avoid.",
};

function getMockResponse(prompt: string): string {
  const l = prompt.toLowerCase();
  if (l.includes("intro") || l.includes("hook")) return MOCK.intro;
  if (l.includes("conclusion") || l.includes("wrap")) return MOCK.conclusion;
  if (l.includes("shorten") || l.includes("concise")) return MOCK.shorten;
  if (l.includes("expand") || l.includes("detail")) return MOCK.expand;
  return MOCK.improve;
}

const QUICK = ["Improve the intro", "Make it more concise", "Expand with detail", "Write a conclusion", "Fix grammar & tone"];

export default function AiWritingAssistantModal({ isOpen, onClose, onInsert }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useModalFocusTrap(ref, isOpen);
  useEscapeKey(isOpen, onClose);

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const submit = useCallback(async (text?: string) => {
    const q = text || prompt.trim();
    if (!q || loading) return;
    setLoading(true);
    await simulateApi({ delay: 1200 });
    setSuggestions((p) => [{ id: `s-${Date.now()}`, prompt: q, text: getMockResponse(q), timestamp: new Date().toLocaleTimeString() }, ...p]);
    setPrompt("");
    setLoading(false);
  }, [prompt, loading]);

  const copy = useCallback((id: string, t: string) => {
    navigator.clipboard.writeText(t);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[999998] bg-overlay/50" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4" onClick={onClose}>
        <div ref={ref} className="w-full max-w-lg max-h-[85vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden" role="dialog" aria-modal="true" aria-label="AI Writing Assistant" onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white"><Sparkles className="w-4 h-4" /></div>
              <div>
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">AI Writing Assistant</h2>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Mock — connect to LLM API for production</p>
              </div>
            </div>
            <button onClick={onClose} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Close"><X className="w-5 h-5" /></button>
          </div>

          {/* Quick prompts */}
          <div className="flex items-center gap-1.5 px-5 py-3 border-b border-gray-100 dark:border-gray-800 overflow-x-auto flex-shrink-0">
            {QUICK.map((qp) => (
              <button key={qp} onClick={() => submit(qp)} disabled={loading} className="flex-shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors">{qp}</button>
            ))}
          </div>

          {/* Suggestions */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {suggestions.length === 0 && !loading && (
              <div className="text-center py-8">
                <Sparkles className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Ask me to improve, rewrite, or generate content.</p>
              </div>
            )}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 py-4">
                <Loader2 className="w-4 h-4 animate-spin text-brand-500" />Generating suggestion…
              </div>
            )}
            {suggestions.map((s) => (
              <div key={s.id} className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800/50">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400"><span className="font-medium text-gray-700 dark:text-gray-300">&ldquo;{s.prompt}&rdquo;</span> · {s.timestamp}</p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-line leading-relaxed">{s.text}</p>
                </div>
                <div className="flex items-center gap-1 px-4 py-2 border-t border-gray-100 dark:border-gray-800">
                  <button onClick={() => onInsert(s.text)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-500 text-white hover:bg-brand-600 transition-colors"><ArrowDownToLine className="w-3 h-3" />Insert</button>
                  <button onClick={() => copy(s.id, s.text)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">{copiedId === s.id ? <Check className="w-3 h-3 text-success-500" /> : <Copy className="w-3 h-3" />}{copiedId === s.id ? "Copied" : "Copy"}</button>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-5 py-3 border-t border-gray-200 dark:border-gray-800 flex-shrink-0">
            <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submit(); }} placeholder="e.g., Improve the intro…" disabled={loading} className="flex-1 h-10 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:border-brand-500 dark:text-white disabled:opacity-50" />
            <button onClick={() => submit()} disabled={!prompt.trim() || loading} className="h-10 px-4 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 disabled:opacity-40 transition-colors">Send</button>
          </div>
        </div>
      </div>
    </>
  );
}
