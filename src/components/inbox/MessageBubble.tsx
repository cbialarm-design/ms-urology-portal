import type { Message } from '../../mock/types';
import { formatDateTime, formatRoleName, formatFileSize } from '../../lib/format';
import { Paperclip } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  isPatient: boolean;
}

export function MessageBubble({ message, isPatient }: MessageBubbleProps) {
  return (
    <div className={`flex ${isPatient ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isPatient ? 'items-end' : 'items-start'}`}>
        {/* Sender info */}
        <div className={`flex items-center gap-2 mb-1.5 ${isPatient ? 'justify-end' : ''}`}>
          <span className="text-xs font-medium text-slate-light">
            {message.senderName}
          </span>
          <span className="text-xs text-slate-lighter">
            {formatRoleName(message.senderRole)}
          </span>
        </div>

        {/* Message body */}
        <div
          className={`px-4 py-3 text-sm leading-relaxed rounded-lg ${
            isPatient
              ? 'bg-navy text-white/95 rounded-br-sm'
              : 'bg-white border border-rule rounded-bl-sm text-slate'
          }`}
        >
          {message.content}
        </div>

        {/* Attachments */}
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-2 space-y-1">
            {message.attachments.map((a) => (
              <div
                key={a.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-cream-dark rounded text-xs text-slate-light"
              >
                <Paperclip className="w-3 h-3" strokeWidth={1.5} />
                {a.name}
                <span className="text-slate-lighter">({formatFileSize(a.size)})</span>
              </div>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <p className={`text-[11px] text-slate-lighter mt-1.5 ${isPatient ? 'text-right' : ''}`}>
          {formatDateTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
