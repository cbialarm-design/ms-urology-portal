import type { Thread } from '../../mock/types';
import { formatRelativeTime, formatRoleName, truncate } from '../../lib/format';

interface ThreadItemProps {
  thread: Thread;
  isActive: boolean;
  onClick: () => void;
}

export function ThreadItem({ thread, isActive, onClick }: ThreadItemProps) {
  const lastMessage = thread.messages[thread.messages.length - 1];

  return (
    <button
      onClick={onClick}
      aria-current={isActive ? 'true' : undefined}
      className={`w-full text-left px-5 py-4 border-b border-rule-light transition-colors duration-200 ${
        isActive
          ? 'bg-cream-dark'
          : 'hover:bg-cream-dark/50'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-1">
        <div className="flex items-center gap-2 min-w-0">
          {thread.unread && (
            <span className="w-2 h-2 rounded-full bg-ochre flex-shrink-0" aria-label="Unread" />
          )}
          <span className={`text-sm truncate ${thread.unread ? 'font-semibold text-navy' : 'font-medium text-slate'}`}>
            {thread.recipientName}
          </span>
        </div>
        <span className="text-xs text-slate-lighter flex-shrink-0">
          {formatRelativeTime(thread.lastMessageAt)}
        </span>
      </div>

      <p className={`text-sm mb-1 ${thread.unread ? 'font-medium text-navy' : 'text-slate-light'}`}>
        {thread.subject}
      </p>

      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-lighter">
          {formatRoleName(lastMessage.senderRole)}
        </span>
        <span className="text-xs text-slate-lighter">&middot;</span>
        <p className="text-xs text-slate-lighter truncate">
          {truncate(lastMessage.content, 80)}
        </p>
      </div>
    </button>
  );
}
