import { useState, useCallback } from 'react';
import { threads as initialThreads } from '../mock/data';
import { currentPatient } from '../mock/data';
import type { Thread, Message } from '../mock/types';
import { ThreadList } from '../components/inbox/ThreadList';
import { ThreadView } from '../components/inbox/ThreadView';
import { EmptyState } from '../components/shared/EmptyState';
import { MessageSquare } from 'lucide-react';

export function InboxPage() {
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    initialThreads[0]?.id ?? null
  );

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? null;

  const handleReply = useCallback(
    (threadId: string, content: string) => {
      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        threadId,
        senderId: currentPatient.id,
        senderName: `${currentPatient.firstName} ${currentPatient.lastName}`,
        senderRole: 'patient',
        content,
        timestamp: new Date().toISOString(),
        read: true,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [...t.messages, newMessage],
                lastMessageAt: newMessage.timestamp,
              }
            : t
        )
      );
    },
    []
  );

  return (
    <div className="flex h-full">
      {/* Thread list — left rail */}
      <div
        className={`w-88 border-r border-rule flex-shrink-0 overflow-y-auto bg-white ${
          activeThread ? 'hidden lg:block' : ''
        }`}
      >
        <div className="px-5 py-4 border-b border-rule">
          <h1 className="font-serif text-lg text-navy">Inbox</h1>
        </div>
        <ThreadList
          threads={threads}
          activeThreadId={activeThreadId}
          onSelectThread={setActiveThreadId}
        />
      </div>

      {/* Thread view — right pane */}
      <div className={`flex-1 ${!activeThread && activeThreadId === null ? '' : ''} ${activeThread ? '' : 'hidden lg:flex'}`}>
        {activeThread ? (
          <ThreadView
            thread={activeThread}
            onReply={handleReply}
            onBack={() => setActiveThreadId(null)}
          />
        ) : (
          <EmptyState
            icon={<MessageSquare className="w-10 h-10" strokeWidth={1.5} />}
            title="Select a conversation"
            description="Choose a message thread from the list to view the conversation."
          />
        )}
      </div>
    </div>
  );
}
