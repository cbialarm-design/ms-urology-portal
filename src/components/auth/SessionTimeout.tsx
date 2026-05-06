import { Clock } from 'lucide-react';
import { Button } from '../shared/Button';

interface SessionTimeoutModalProps {
  onExtend: () => void;
  onSignOut: () => void;
}

export function SessionTimeoutModal({ onExtend, onSignOut }: SessionTimeoutModalProps) {
  return (
    <div
      className="fixed inset-0 bg-navy/30 flex items-center justify-center z-50"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="timeout-title"
      aria-describedby="timeout-desc"
    >
      <div className="bg-white rounded border border-rule p-8 shadow-card max-w-sm w-full mx-4 animate-fade-up">
        <Clock className="w-8 h-8 text-ochre mx-auto mb-4" strokeWidth={1.5} />

        <h2 id="timeout-title" className="font-serif text-lg text-navy text-center mb-2">
          Your session is about to expire
        </h2>
        <p id="timeout-desc" className="text-sm text-slate-light text-center mb-6 leading-relaxed">
          For your security, you will be automatically signed out in approximately
          2 minutes due to inactivity.
        </p>

        <div className="space-y-3">
          <Button onClick={onExtend} className="w-full" autoFocus>
            Continue session
          </Button>
          <Button variant="ghost" onClick={onSignOut} className="w-full">
            Sign out now
          </Button>
        </div>
      </div>
    </div>
  );
}
