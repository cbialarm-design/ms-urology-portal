import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { SessionTimeoutModal } from '../auth/SessionTimeout';
import { useSessionTimeout } from '../../lib/session';
import { useAuth } from '../../lib/AuthContext';

export function AppShell() {
  const { signOut } = useAuth();
  const { showWarning, extendSession } = useSessionTimeout(signOut);

  return (
    <div className="h-screen flex flex-col bg-cream">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-cream">
          <Outlet />
        </main>
      </div>

      {showWarning && (
        <SessionTimeoutModal
          onExtend={extendSession}
          onSignOut={signOut}
        />
      )}
    </div>
  );
}
