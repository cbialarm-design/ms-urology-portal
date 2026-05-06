import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { auditLog } from './audit';

interface AuthState {
  isAuthenticated: boolean;
  patientId: string | null;
}

interface AuthContextValue extends AuthState {
  signIn: (patientId: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    // NOTE: In production, session state must come from an HttpOnly Secure cookie,
    // not from client-side state. This in-memory approach is for the prototype only.
    isAuthenticated: false,
    patientId: null,
  });

  const signIn = useCallback((patientId: string) => {
    setAuth({ isAuthenticated: true, patientId });
    auditLog('session.sign_in', patientId);
  }, []);

  const signOut = useCallback(() => {
    auditLog('session.sign_out', auth.patientId ?? undefined);
    setAuth({ isAuthenticated: false, patientId: null });
  }, [auth.patientId]);

  return (
    <AuthContext.Provider value={{ ...auth, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
