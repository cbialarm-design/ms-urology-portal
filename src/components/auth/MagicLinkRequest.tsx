import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';
import { Button } from '../shared/Button';

type ContactMethod = 'phone' | 'email';

export function MagicLinkRequest() {
  const [method, setMethod] = useState<ContactMethod>('phone');
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    // HIPAA: Do not pass PHI in the URL. Use state for the confirmation page.
    navigate('/auth/sent', { state: { method } });
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-fade-up">
        <div className="text-center mb-10">
          <Shield className="w-8 h-8 text-navy mx-auto mb-4" strokeWidth={1.5} />
          <h1 className="font-serif text-2xl text-navy mb-2">
            MS Urology Clinic
          </h1>
          <p className="text-sm text-slate-lighter">
            Secure Patient Portal
          </p>
        </div>

        <div className="bg-white rounded border border-rule p-8 shadow-subtle">
          <h2 className="font-serif text-lg text-navy mb-1">Sign in</h2>
          <p className="text-sm text-slate-light mb-6">
            Enter your phone number or email address to receive a secure sign-in link.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Method toggle */}
            <div className="flex gap-1 p-1 bg-cream-dark rounded mb-5">
              <button
                type="button"
                onClick={() => { setMethod('phone'); setValue(''); }}
                className={`flex-1 text-sm py-2 rounded transition-colors duration-200 ${
                  method === 'phone'
                    ? 'bg-white text-navy font-medium shadow-subtle'
                    : 'text-slate-lighter hover:text-slate-light'
                }`}
              >
                Phone
              </button>
              <button
                type="button"
                onClick={() => { setMethod('email'); setValue(''); }}
                className={`flex-1 text-sm py-2 rounded transition-colors duration-200 ${
                  method === 'email'
                    ? 'bg-white text-navy font-medium shadow-subtle'
                    : 'text-slate-lighter hover:text-slate-light'
                }`}
              >
                Email
              </button>
            </div>

            <label className="block text-xs font-medium text-slate-light uppercase tracking-wider mb-1.5">
              {method === 'phone' ? 'Phone Number' : 'Email Address'}
            </label>
            <input
              type={method === 'phone' ? 'tel' : 'email'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={method === 'phone' ? '(601) 555-0142' : 'patient@email.com'}
              className="w-full px-4 py-3 border border-rule rounded text-sm text-slate bg-cream focus:outline-none focus:border-navy-lighter focus:ring-1 focus:ring-navy-lighter transition-colors duration-200"
              autoComplete={method === 'phone' ? 'tel' : 'email'}
              required
            />

            <Button type="submit" className="w-full mt-5">
              Send secure link
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-lighter mt-6 leading-relaxed max-w-sm mx-auto">
          By signing in, you confirm that you are an approved patient of
          MS Urology Clinic PLLC. This portal is for existing patients only.
        </p>
      </div>
    </div>
  );
}
