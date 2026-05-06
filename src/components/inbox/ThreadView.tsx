import { useEffect } from 'react';
import type { Thread, Message } from '../../mock/types';
import { MessageBubble } from './MessageBubble';
import { Composer } from './Composer';
import { Tag } from '../shared/Tag';
import { formatRoleName } from '../../lib/format';
import { auditLog } from '../../lib/audit';
import { currentPatient } from '../../mock/data';
import { ArrowLeft } from 'lucide-react';

interface ThreadViewProps {
  thread: Thread;
  onReply: (threadId: string, content: string) => void;
  onBack?: () => void;
}

export function ThreadView({ thread, onReply, onBack }: ThreadViewProps) {
  useEffect(() => {
    auditLog('thread.open', thread.id);
  }, [thread.id]);

  return (
    <div className="flex flex-col h-full">
      {/* Thread header */}
      <div className="px-6 py-4 border-b border-rule bg-white flex-shrink-0">
        <div className="flex items-center gap-3 mb-1">
          {onBack && (
            <button
              onClick={onBack}
              className="text-slate-lighter hover:text-navy transition-colors duration-200 lg:hidden"
              aria-label="Back to inbox"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
          )}
          <h2 className="font-serif text-lg text-navy">{thread.subject}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Tag>{formatRoleName(thread.recipientRole)}</Tag>
          <span className="text-xs text-slate-lighter">{thread.recipientName}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6" role="log" aria-label="Conversation messages">
        {thread.messages.map((msg: Message) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isPatient={msg.senderId === currentPatient.id}
          />
        ))}
      </div>

      {/* Reply composer */}
      <Composer
        threadId={thread.id}
        onSend={(content) => onReply(thread.id, content)}
      />
    </div>
  );
}
