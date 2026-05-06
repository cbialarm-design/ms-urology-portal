import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Smartphone, ArrowLeft } from 'lucide-react';
import { Button } from '../shared/Button';
import { useAuth } from '../../lib/AuthContext';

export function MagicLinkSent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const method = (location.state as { method?: string })?.method ?? 'phone';

  const handleMockSignIn = () => {
    // In production, the magic link would contain a one-time token.
    // Here we simulate the sign-in for demo purposes.
    signIn('patient-1');
    navigate('/inbox');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-fade-up text-center">
        <div className="bg-white rounded border border-rule p-8 shadow-subtle">
          {method === 'email' ? (
            <Mail className="w-10 h-10 text-navy mx-auto mb-4" strokeWidth={1.5} />
          ) : (
            <Smartphone className="w-10 h-10 text-navy mx-auto mb-4" strokeWidth={1.5} />
          )}

          <h2 className="font-serif text-lg text-navy mb-2">
            A secure link has been sent
          </h2>
          {/* HIPAA: Do not echo back the phone number or email address */}
          <p className="text-sm text-slate-light mb-6 leading-relaxed">
            Please check your {method === 'email' ? 'email inbox' : 'text messages'} for
            a secure sign-in link. The link will expire in 15 minutes.
          </p>

          <div className="space-y-3">
            {/* Demo shortcut — would not exist in production */}
            <Button onClick={handleMockSignIn} className="w-full">
              Open portal (demo)
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/auth')}
              className="w-full"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              Back to sign in
            </Button>
          </div>
        </div>

        <p className="text-xs text-slate-lighter mt-6 leading-relaxed">
          If you did not request this link, you may safely ignore this message.
        </p>
      </div>
    </div>
  );
}
