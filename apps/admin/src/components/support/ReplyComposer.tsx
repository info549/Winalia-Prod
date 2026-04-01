import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { supportReplySchema, parseForm, FieldError } from '@/lib/validation';

interface ReplyComposerProps {
  onSendReply: (message: string) => Promise<void>;
  isSubmitting: boolean;
}

export function ReplyComposer({ onSendReply, isSubmitting }: ReplyComposerProps) {
  const [reply, setReply] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSend = async () => {
    const result = parseForm(supportReplySchema, { message: reply });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    await onSendReply(result.data.message);
    setReply('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-1">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Type your reply..."
          className={`flex-1 h-10 rounded-lg border ${
            errors.message ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
          } bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white`}
          value={reply}
          onChange={(e) => {
            setReply(e.target.value);
            if (errors.message) setErrors({});
          }}
          onKeyPress={handleKeyPress}
          disabled={isSubmitting}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'reply-error' : undefined}
        />
        <button
          onClick={handleSend}
          disabled={isSubmitting}
          className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </div>
      <FieldError field="message" errors={errors} id="reply-error" />
    </div>
  );
}
