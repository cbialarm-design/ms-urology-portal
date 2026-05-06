import { LogOut, Shield } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { currentPatient } from '../../mock/data';
import { IconButton } from '../shared/IconButton';

export function Header() {
  const { signOut } = useAuth();

  return (
    <header className="h-16 border-b border-rule bg-white/80 backdrop-blur-sm flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <Shield className="w-5 h-5 text-navy" strokeWidth={1.5} />
        <div>
          <span className="font-serif text-base font-semibold text-navy tracking-tight">
            MS Urology Clinic
          </span>
          <span className="text-xs text-slate-lighter ml-2 hidden sm:inline">
            Patient Portal
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-light hidden md:inline">
          {currentPatient.honorific} {currentPatient.lastName}
        </span>
        <IconButton label="Sign out" onClick={signOut}>
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
        </IconButton>
      </div>
    </header>
  );
}
