import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { careTeams, currentPatient } from '../mock/data';
import type { TeamRole } from '../mock/types';
import { Button } from '../components/shared/Button';
import { auditLog } from '../lib/audit';
import { formatRoleName } from '../lib/format';
import { Send, Paperclip } from 'lucide-react';
import { IconButton } from '../components/shared/IconButton';

const roles: TeamRole[] = ['physician', 'physician_extender', 'nurse', 'scheduler'];

export function ComposePage() {
  const navigate = useNavigate();
  const [teamId, setTeamId] = useState(currentPatient.primaryTeamId);
  const [recipientRole, setRecipientRole] = useState<TeamRole>('physician');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  const selectedTeam = careTeams.find((t) => t.id === teamId);

  const getRecipientName = () => {
    if (!selectedTeam) return '';
    const member = {
      physician: selectedTeam.physician,
      physician_extender: selectedTeam.physicianExtender,
      nurse: selectedTeam.nurse,
      scheduler: selectedTeam.scheduler,
    }[recipientRole];
    return member?.name ?? '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;

    auditLog('message.compose', undefined, {
      teamId,
      recipientRole,
      subject: subject.slice(0, 50),
    });

    setSent(true);
    setTimeout(() => navigate('/inbox'), 2000);
  };

  if (sent) {
    return (
      <div className="max-w-xl mx-auto px-6 py-16 text-center animate-fade-up">
        <div className="bg-white border border-rule rounded p-8 shadow-subtle">
          <h2 className="font-serif text-lg text-navy mb-2">Message sent</h2>
          <p className="text-sm text-slate-light">
            Your message has been delivered to {getRecipientName()}.
            You will be redirected to your inbox shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-8 animate-fade-up">
      <h1 className="font-serif text-2xl text-navy mb-6">New Message</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-rule rounded p-6 shadow-subtle">
        {/* Team selection */}
        <fieldset className="mb-5">
          <label className="block text-xs font-medium text-slate-lighter uppercase tracking-wider mb-1.5">
            Care Team
          </label>
          <select
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className="w-full px-4 py-2.5 border border-rule rounded text-sm text-slate bg-cream focus:outline-none focus:border-navy-lighter focus:ring-1 focus:ring-navy-lighter"
          >
            {careTeams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name} — {team.physician.name}
              </option>
            ))}
          </select>
        </fieldset>

        {/* Role selection */}
        <fieldset className="mb-5">
          <label className="block text-xs font-medium text-slate-lighter uppercase tracking-wider mb-1.5">
            Recipient
          </label>
          <div className="grid grid-cols-2 gap-2">
            {roles.map((role) => {
              const member = selectedTeam
                ? {
                    physician: selectedTeam.physician,
                    physician_extender: selectedTeam.physicianExtender,
                    nurse: selectedTeam.nurse,
                    scheduler: selectedTeam.scheduler,
                  }[role]
                : null;

              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRecipientRole(role)}
                  className={`text-left px-3 py-2.5 border rounded text-sm transition-colors duration-200 ${
                    recipientRole === role
                      ? 'border-navy bg-cream-dark text-navy font-medium'
                      : 'border-rule text-slate-light hover:border-navy-lighter'
                  }`}
                >
                  <span className="block text-xs text-slate-lighter">
                    {formatRoleName(role)}
                  </span>
                  <span className="block truncate">{member?.name}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Subject */}
        <fieldset className="mb-5">
          <label
            htmlFor="compose-subject"
            className="block text-xs font-medium text-slate-lighter uppercase tracking-wider mb-1.5"
          >
            Subject
          </label>
          <input
            id="compose-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What is your message about?"
            className="w-full px-4 py-2.5 border border-rule rounded text-sm text-slate bg-cream focus:outline-none focus:border-navy-lighter focus:ring-1 focus:ring-navy-lighter"
            required
          />
        </fieldset>

        {/* Body */}
        <fieldset className="mb-5">
          <label
            htmlFor="compose-body"
            className="block text-xs font-medium text-slate-lighter uppercase tracking-wider mb-1.5"
          >
            Message
          </label>
          <textarea
            id="compose-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Type your message here..."
            rows={6}
            className="w-full px-4 py-3 border border-rule rounded text-sm text-slate bg-cream resize-none focus:outline-none focus:border-navy-lighter focus:ring-1 focus:ring-navy-lighter"
            required
          />
          {body.length > 0 && (
            <p className="text-xs text-slate-lighter mt-1 text-right">{body.length} characters</p>
          )}
        </fieldset>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <IconButton label="Attach file" type="button">
            <Paperclip className="w-4 h-4" strokeWidth={1.5} />
          </IconButton>
          <div className="flex items-center gap-3">
            <Button variant="secondary" type="button" onClick={() => navigate('/inbox')}>
              Cancel
            </Button>
            <Button type="submit" disabled={!subject.trim() || !body.trim()}>
              <Send className="w-4 h-4" strokeWidth={1.5} />
              Send Message
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
