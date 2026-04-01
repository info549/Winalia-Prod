"use client";

import React, { useState } from "react";
import { blogQualityTools } from "@/config/features";
import { usePlagiarismCheck } from "@/hooks/quality/usePlagiarismCheck";
import { useReadabilityScore } from "@/hooks/quality/useReadabilityScore";
import { useSeoScore } from "@/hooks/quality/useSeoScore";
import { useHeadlineAnalyzer } from "@/hooks/quality/useHeadlineAnalyzer";
import PlagiarismBadge from "./PlagiarismBadge";
import ReadabilityGauge from "./ReadabilityGauge";
import SeoScorePanel from "./SeoScorePanel";
import HeadlineAnalyzer from "./HeadlineAnalyzer";
import AiWritingAssistantModal from "./AiWritingAssistantModal";
import {
  ShieldCheck, BookOpen, Search, Type, Sparkles,
  ChevronDown, ChevronUp,
} from "lucide-react";

interface EditorQualityToolbarProps {
  title: string;
  content: string;
  excerpt: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  tags?: string[];
  onInsertText?: (text: string) => void;
}

interface ToolTab {
  id: string;
  label: string;
  icon: typeof ShieldCheck;
  enabled: boolean;
}

export default function EditorQualityToolbar({
  title,
  content,
  excerpt,
  metaTitle,
  metaDescription,
  keywords = [],
  tags = [],
  onInsertText,
}: EditorQualityToolbarProps) {
  const tools: ToolTab[] = [
    { id: "plagiarism", label: "Plagiarism", icon: ShieldCheck, enabled: blogQualityTools.plagiarismChecker },
    { id: "readability", label: "Readability", icon: BookOpen, enabled: blogQualityTools.readabilityScore },
    { id: "seo", label: "SEO", icon: Search, enabled: blogQualityTools.seoScore },
    { id: "headline", label: "Headline", icon: Type, enabled: blogQualityTools.headlineAnalyzer },
    { id: "ai", label: "AI Assistant", icon: Sparkles, enabled: blogQualityTools.aiWritingAssistant },
  ];

  const enabledTools = tools.filter((t) => t.enabled);

  // If no tools are enabled, render nothing
  if (enabledTools.length === 0) return null;

  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // Hooks (always called — results ignored if feature disabled)
  const plagiarism = usePlagiarismCheck();
  const readability = useReadabilityScore(content);
  const seo = useSeoScore({ title, content, excerpt, metaTitle, metaDescription, keywords, tags });
  const headline = useHeadlineAnalyzer(title);

  const handleTabClick = (id: string) => {
    if (id === "ai") {
      setAiModalOpen(true);
      return;
    }
    setActiveTab(activeTab === id ? null : id);
    setCollapsed(false);
  };

  // Mini score badges for the tab bar
  const getScoreBadge = (id: string) => {
    switch (id) {
      case "plagiarism":
        return plagiarism.result ? (
          <ScoreDot score={plagiarism.result.score} />
        ) : null;
      case "readability":
        return readability ? <ScoreDot score={readability.score} /> : null;
      case "seo":
        return seo ? <ScoreDot score={seo.score} /> : null;
      case "headline":
        return headline ? <ScoreDot score={headline.score} /> : null;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
        {/* Toolbar header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Quality Tools
          </span>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            aria-label={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>

        {!collapsed && (
          <>
            {/* Tab bar */}
            <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-100 dark:border-gray-800 overflow-x-auto">
              {enabledTools.map((tool) => {
                const isActive = activeTab === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => handleTabClick(tool.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex-shrink-0 ${
                      isActive
                        ? "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <tool.icon className="w-3.5 h-3.5" />
                    {tool.label}
                    {getScoreBadge(tool.id)}
                  </button>
                );
              })}
            </div>

            {/* Active panel */}
            {activeTab && (
              <div className="p-4">
                {activeTab === "plagiarism" && blogQualityTools.plagiarismChecker && (
                  <PlagiarismBadge
                    result={plagiarism.result}
                    loading={plagiarism.loading}
                    error={plagiarism.error}
                    onCheck={() => plagiarism.check(content)}
                    onReset={plagiarism.reset}
                  />
                )}
                {activeTab === "readability" && blogQualityTools.readabilityScore && (
                  <ReadabilityGauge result={readability} />
                )}
                {activeTab === "seo" && blogQualityTools.seoScore && (
                  <SeoScorePanel result={seo} />
                )}
                {activeTab === "headline" && blogQualityTools.headlineAnalyzer && (
                  <HeadlineAnalyzer result={headline} />
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* AI Modal */}
      {blogQualityTools.aiWritingAssistant && (
        <AiWritingAssistantModal
          isOpen={aiModalOpen}
          onClose={() => setAiModalOpen(false)}
          onInsert={(text) => {
            onInsertText?.(text);
            setAiModalOpen(false);
          }}
          articleTitle={title}
          articleContent={content}
        />
      )}
    </>
  );
}

function ScoreDot({ score }: { score: number }) {
  const color =
    score >= 70
      ? "bg-success-500"
      : score >= 40
        ? "bg-warning-500"
        : "bg-error-500";

  return (
    <span className={`w-2 h-2 rounded-full ${color} flex-shrink-0`} title={`Score: ${score}`} />
  );
}
