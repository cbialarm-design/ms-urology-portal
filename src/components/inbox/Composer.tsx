import { useState } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { Button } from '../shared/Button';
import { IconButton } from '../shared/IconButton';
import { auditLog } from '../../lib/audit';

interface ComposerProps {
  threadId: string;
  onSend: (content: string) => void;
}

export function Composer({ threadId, onSend }: ComposerProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    auditLog('message.reply', threadId);
    onSend(content.trim());
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-rule bg-white p-4">
      <label htmlFor="reply-input" className="sr-only">
        Reply to this conversation
      </label>
      <textarea
        id="reply-input"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your reply..."
        rows={3}
        className="w-full px-4 py-3 border border-rule rounded text-sm text-slate bg-cream resize-none focus:outline-none focus:border-navy-lighter focus:ring-1 focus:ring-navy-lighter transition-colors duration-200"
      />
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1">
          <IconButton label="Attach file" type="button">
            <Paperclip className="w-4 h-4" strokeWidth={1.5} />
          </IconButton>
          {content.length > 0 && (
            <span className="text-xs text-slate-lighter ml-2">
              {content.length} characters
            </span>
          )}
        </div>
        <Button type="submit" disabled={!content.trim()}>
          <Send className="w-4 h-4" strokeWidth={1.5} />
          Send
        </Button>
      </div>
    </form>
  );
}
