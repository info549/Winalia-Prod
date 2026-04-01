import { useCallback, useEffect, useRef, useState } from 'react';
import { generateSlug, buildCanonicalUrl } from '@/lib/blog/seoValidation';

export type EditorMode = 'richtext' | 'markdown';
export type EditorTab = 'write' | 'preview';

export interface FormatAction {
  id: string;
  label: string;
  icon: string;
  /** execCommand command name (richtext) or markdown wrapper */
  command?: string;
  /** Value for execCommand (e.g. heading tag) */
  value?: string;
  /** Markdown prefix/suffix for wrapping selection */
  mdBefore?: string;
  mdAfter?: string;
  /** Keyboard shortcut label */
  shortcut?: string;
  /** Keyboard shortcut key (lowercase) */
  shortcutKey?: string;
  /** Requires Ctrl/Cmd */
  shortcutMod?: boolean;
  /** Requires Shift */
  shortcutShift?: boolean;
  /** Group separator after this item */
  dividerAfter?: boolean;
}

export const FORMAT_ACTIONS: FormatAction[] = [
  { id: 'h1', label: 'Heading 1', icon: 'heading-1', command: 'formatBlock', value: 'h1', mdBefore: '# ', mdAfter: '', shortcut: 'Ctrl+1', shortcutKey: '1', shortcutMod: true },
  { id: 'h2', label: 'Heading 2', icon: 'heading-2', command: 'formatBlock', value: 'h2', mdBefore: '## ', mdAfter: '', shortcut: 'Ctrl+2', shortcutKey: '2', shortcutMod: true },
  { id: 'h3', label: 'Heading 3', icon: 'heading-3', command: 'formatBlock', value: 'h3', mdBefore: '### ', mdAfter: '', shortcut: 'Ctrl+3', shortcutKey: '3', shortcutMod: true },
  { id: 'h4', label: 'Heading 4', icon: 'heading-4', command: 'formatBlock', value: 'h4', mdBefore: '#### ', mdAfter: '', shortcut: 'Ctrl+4', shortcutKey: '4', shortcutMod: true, dividerAfter: true },
  { id: 'bold', label: 'Bold', icon: 'bold', command: 'bold', mdBefore: '**', mdAfter: '**', shortcut: 'Ctrl+B', shortcutKey: 'b', shortcutMod: true },
  { id: 'italic', label: 'Italic', icon: 'italic', command: 'italic', mdBefore: '_', mdAfter: '_', shortcut: 'Ctrl+I', shortcutKey: 'i', shortcutMod: true },
  { id: 'underline', label: 'Underline', icon: 'underline', command: 'underline', mdBefore: '<u>', mdAfter: '</u>', shortcut: 'Ctrl+U', shortcutKey: 'u', shortcutMod: true, dividerAfter: true },
  { id: 'ul', label: 'Bullet List', icon: 'list', command: 'insertUnorderedList', mdBefore: '- ', mdAfter: '', shortcut: 'Ctrl+Shift+8', shortcutKey: '8', shortcutMod: true, shortcutShift: true },
  { id: 'ol', label: 'Numbered List', icon: 'list-ordered', command: 'insertOrderedList', mdBefore: '1. ', mdAfter: '', shortcut: 'Ctrl+Shift+7', shortcutKey: '7', shortcutMod: true, shortcutShift: true },
  { id: 'quote', label: 'Block Quote', icon: 'quote', command: 'formatBlock', value: 'blockquote', mdBefore: '> ', mdAfter: '', shortcut: 'Ctrl+Shift+B', shortcutKey: 'b', shortcutMod: true, shortcutShift: true, dividerAfter: true },
  { id: 'code', label: 'Code Block', icon: 'code', command: 'formatBlock', value: 'pre', mdBefore: '```\n', mdAfter: '\n```', shortcut: 'Ctrl+E', shortcutKey: 'e', shortcutMod: true },
  { id: 'link', label: 'Insert Link', icon: 'link', mdBefore: '[', mdAfter: '](url)', shortcut: 'Ctrl+K', shortcutKey: 'k', shortcutMod: true },
  { id: 'image', label: 'Insert Image', icon: 'image', mdBefore: '![alt](', mdAfter: ')', dividerAfter: true },
  { id: 'table', label: 'Insert Table', icon: 'table', mdBefore: '| Header | Header |\n|--------|--------|\n| Cell   | Cell   |', mdAfter: '' },
];

export interface ArticleEditorState {
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImageUrl: string;
  // SEO fields
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  ogImageUrl: string;
  socialPreviewTitle: string;
  socialPreviewDescription: string;
  socialPreviewImageUrl: string;
}

interface UseArticleEditorOptions {
  initialState?: Partial<ArticleEditorState>;
}

export function useArticleEditor(options: UseArticleEditorOptions = {}) {
  const { initialState } = options;

  const [state, setState] = useState<ArticleEditorState>({
    title: initialState?.title ?? '',
    content: initialState?.content ?? '',
    excerpt: initialState?.excerpt ?? '',
    category: initialState?.category ?? 'news',
    tags: initialState?.tags ?? [],
    coverImageUrl: initialState?.coverImageUrl ?? '',
    slug: initialState?.slug ?? '',
    metaTitle: initialState?.metaTitle ?? '',
    metaDescription: initialState?.metaDescription ?? '',
    keywords: initialState?.keywords ?? [],
    canonicalUrl: initialState?.canonicalUrl ?? '',
    ogImageUrl: initialState?.ogImageUrl ?? '',
    socialPreviewTitle: initialState?.socialPreviewTitle ?? '',
    socialPreviewDescription: initialState?.socialPreviewDescription ?? '',
    socialPreviewImageUrl: initialState?.socialPreviewImageUrl ?? '',
  });

  // Track whether user has manually edited the slug
  const slugManuallyEdited = useRef(!!initialState?.slug);

  // Auto-generate slug from title when not manually edited
  useEffect(() => {
    if (!slugManuallyEdited.current && state.title) {
      const auto = generateSlug(state.title);
      setState((prev) => ({
        ...prev,
        slug: auto,
        canonicalUrl: prev.canonicalUrl || buildCanonicalUrl(auto),
      }));
    }
  }, [state.title]);

  const [mode, setMode] = useState<EditorMode>('richtext');
  const [activeTab, setActiveTab] = useState<EditorTab>('write');
  const editorRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const updateField = useCallback(<K extends keyof ArticleEditorState>(
    field: K,
    value: ArticleEditorState[K],
  ) => {
    setState((prev) => ({ ...prev, [field]: value }));
  }, []);

  /** Execute a rich-text formatting command */
  const execFormat = useCallback((action: FormatAction) => {
    if (mode === 'markdown') {
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selected = textarea.value.substring(start, end);
      const before = action.mdBefore ?? '';
      const after = action.mdAfter ?? '';
      const replacement = before + (selected || action.label) + after;

      const newValue =
        textarea.value.substring(0, start) +
        replacement +
        textarea.value.substring(end);

      updateField('content', newValue);

      // Restore cursor position after React re-render
      requestAnimationFrame(() => {
        textarea.focus();
        const cursorPos = start + before.length + (selected || action.label).length;
        textarea.setSelectionRange(cursorPos, cursorPos);
      });
      return;
    }

    // Rich text mode
    if (action.id === 'link') {
      const url = prompt('Enter URL:');
      if (url) {
        document.execCommand('createLink', false, url);
      }
      return;
    }

    if (action.id === 'image') {
      // Placeholder — will be replaced by Media Library callback
      const url = prompt('Enter image URL:');
      if (url) {
        document.execCommand('insertHTML', false, `<img src="${url}" alt="image" class="max-w-full rounded-lg my-4" />`);
      }
      return;
    }

    if (action.id === 'table') {
      document.execCommand(
        'insertHTML',
        false,
        '<table class="w-full border-collapse my-4"><thead><tr><th class="border border-gray-300 px-3 py-2">Header</th><th class="border border-gray-300 px-3 py-2">Header</th></tr></thead><tbody><tr><td class="border border-gray-300 px-3 py-2">Cell</td><td class="border border-gray-300 px-3 py-2">Cell</td></tr></tbody></table>',
      );
      return;
    }

    if (action.command === 'formatBlock' && action.value) {
      document.execCommand('formatBlock', false, `<${action.value}>`);
    } else if (action.command) {
      document.execCommand(action.command, false, action.value);
    }

    editorRef.current?.focus();
  }, [mode, updateField]);

  /** Sync contentEditable innerHTML → state */
  const handleContentChange = useCallback(() => {
    if (editorRef.current) {
      updateField('content', editorRef.current.innerHTML);
    }
  }, [updateField]);

  /** Handle keyboard shortcuts in the editor */
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const mod = e.metaKey || e.ctrlKey;
    if (!mod) return;

    const action = FORMAT_ACTIONS.find((a) => {
      if (!a.shortcutKey || !a.shortcutMod) return false;
      if (a.shortcutKey !== e.key.toLowerCase()) return false;
      if (a.shortcutShift && !e.shiftKey) return false;
      if (!a.shortcutShift && e.shiftKey) return false;
      return true;
    });

    if (action) {
      e.preventDefault();
      execFormat(action);
    }
  }, [execFormat]);

  /** Insert an image URL from the Media Library */
  const insertImage = useCallback((url: string, alt = 'image') => {
    if (mode === 'markdown') {
      const textarea = textareaRef.current;
      if (!textarea) return;
      const pos = textarea.selectionStart;
      const insert = `![${alt}](${url})`;
      const newValue =
        textarea.value.substring(0, pos) + insert + textarea.value.substring(pos);
      updateField('content', newValue);
    } else {
      editorRef.current?.focus();
      document.execCommand(
        'insertHTML',
        false,
        `<img src="${url}" alt="${alt}" class="max-w-full rounded-lg my-4" />`,
      );
      handleContentChange();
    }
  }, [mode, updateField, handleContentChange]);

  /** Mark slug as manually edited (disables auto-generation from title). */
  const markSlugManual = useCallback(() => {
    slugManuallyEdited.current = true;
  }, []);

  /** Reset slug to auto-generation mode. */
  const resetSlugAuto = useCallback(() => {
    slugManuallyEdited.current = false;
  }, []);

  return {
    state,
    setState,
    updateField,
    mode,
    setMode,
    activeTab,
    setActiveTab,
    editorRef,
    textareaRef,
    execFormat,
    handleContentChange,
    handleKeyDown,
    insertImage,
    markSlugManual,
    resetSlugAuto,
    isSlugManual: slugManuallyEdited,
  };
}
