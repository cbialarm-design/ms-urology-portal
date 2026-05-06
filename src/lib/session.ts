import { useEffect, useRef, useState, useCallback } from 'react';

const TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes — HIPAA control surface
const WARNING_MS = 13 * 60 * 1000; // 13 minutes — 2-minute warning

/**
 * Session idle timeout hook.
 *
 * HIPAA §164.312(a)(2)(iii) requires automatic logoff.
 * This implements a 15-minute absolute idle timeout with a 2-minute warning.
 *
 * NOTE: In production, session state must use HttpOnly Secure cookies —
 * sessionStorage is used here only for the prototype.
 */
export function useSessionTimeout(onLogout: () => void) {
  const [showWarning, setShowWarning] = useState(false);
  const warningTimer = useRef<ReturnType<typeof setTimeout>>();
  const logoutTimer = useRef<ReturnType<typeof setTimeout>>();

  const resetTimers = useCallback(() => {
    setShowWarning(false);
    clearTimeout(warningTimer.current);
    clearTimeout(logoutTimer.current);

    warningTimer.current = setTimeout(() => {
      setShowWarning(true);
    }, WARNING_MS);

    logoutTimer.current = setTimeout(() => {
      onLogout();
    }, TIMEOUT_MS);
  }, [onLogout]);

  const extendSession = useCallback(() => {
    resetTimers();
  }, [resetTimers]);

  useEffect(() => {
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => {
      if (!showWarning) {
        resetTimers();
      }
    };

    events.forEach((e) => window.addEventListener(e, handleActivity));
    resetTimers();

    return () => {
      events.forEach((e) => window.removeEventListener(e, handleActivity));
      clearTimeout(warningTimer.current);
      clearTimeout(logoutTimer.current);
    };
  }, [resetTimers, showWarning]);

  return { showWarning, extendSession };
}
