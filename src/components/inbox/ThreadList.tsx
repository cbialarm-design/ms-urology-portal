import type { Thread } from '../../mock/types';
import { ThreadItem } from './ThreadItem';
import { EmptyState } from '../shared/EmptyState';
import { Inbox } from 'lucide-react';

interface ThreadListProps {
  threads: Thread[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string) => void;
}

export function ThreadList({ threads, activeThreadId, onSelectThread }: ThreadListProps) {
  if (threads.length === 0) {
    return (
      <EmptyState
        icon={<Inbox className="w-10 h-10" strokeWidth={1.5} />}
        title="No messages"
        description="Your inbox is empty. Use the compose button to send a new message to your care team."
      />
    );
  }

  return (
    <div role="listbox" aria-label="Message threads">
      {threads.map((thread) => (
        <ThreadItem
          key={thread.id}
          thread={thread}
          isActive={thread.id === activeThreadId}
          onClick={() => onSelectThread(thread.id)}
        />
      ))}
    </div>
  );
}
