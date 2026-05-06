import { useEffect } from 'react';
import { currentPatient, careTeams, sessionActivity } from '../../mock/data';
import { formatDate, formatDateTime } from '../../lib/format';
import { auditLog } from '../../lib/audit';
import { Divider } from '../shared/Divider';
import { Tag } from '../shared/Tag';
import { User, Shield, Clock, Users, ArrowRightLeft } from 'lucide-react';

export function ProfileView() {
  useEffect(() => {
    auditLog('profile.view');
  }, []);

  const primaryTeam = careTeams.find((t) => t.id === currentPatient.primaryTeamId);

  return (
    <div className="max-w-2xl mx-auto px-6 py-8 animate-fade-up">
      <h1 className="font-serif text-2xl text-navy mb-8">My Profile</h1>

      {/* Demographics (read-only, from EHR) */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-slate-lighter" strokeWidth={1.5} />
          <h2 className="font-serif text-base text-navy">Patient Information</h2>
        </div>
        <div className="bg-white border border-rule rounded p-5 space-y-3 text-sm">
          <Row label="Name" value={`${currentPatient.honorific} ${currentPatient.firstName} ${currentPatient.lastName}`} />
          <Row label="Date of Birth" value={formatDate(currentPatient.dateOfBirth)} />
          <Row label="Phone" value={currentPatient.phone} />
          <Row label="Email" value={currentPatient.email} />
          <Row label="Address" value={currentPatient.address} />
          <Divider />
          <Row label="Insurance" value={currentPatient.insuranceProvider} />
          <Row label="Member ID" value={currentPatient.memberId} />
        </div>
        <p className="text-xs text-slate-lighter mt-2">
          To update your information, please contact the clinic directly.
        </p>
      </section>

      {/* Communication Preferences */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-slate-lighter" strokeWidth={1.5} />
          <h2 className="font-serif text-base text-navy">Communication Preferences</h2>
        </div>
        <div className="bg-white border border-rule rounded p-5 text-sm">
          <Row
            label="Sign-in link delivery"
            value={
              currentPatient.preferredContact === 'sms'
                ? 'Text message (SMS)'
                : 'Email'
            }
          />
        </div>
      </section>

      {/* Care Team */}
      {primaryTeam && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-slate-lighter" strokeWidth={1.5} />
            <h2 className="font-serif text-base text-navy">Current Care Team</h2>
          </div>
          <div className="bg-white border border-rule rounded p-5 space-y-3 text-sm">
            <TeamMember name={primaryTeam.physician.name} title={primaryTeam.physician.title} role="Physician" />
            <TeamMember name={primaryTeam.physicianExtender.name} title={primaryTeam.physicianExtender.title} role="Physician Extender" />
            <TeamMember name={primaryTeam.nurse.name} title={primaryTeam.nurse.title} role="Nurse" />
            <TeamMember name={primaryTeam.scheduler.name} title={primaryTeam.scheduler.title} role="Scheduler" />
          </div>

          {/* Transfer history */}
          {currentPatient.teamTransferHistory.length > 0 && (
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-3">
                <ArrowRightLeft className="w-3.5 h-3.5 text-slate-lighter" strokeWidth={1.5} />
                <h3 className="text-xs font-medium text-slate-lighter uppercase tracking-wider">
                  Team Transfer History
                </h3>
              </div>
              <div className="space-y-2">
                {currentPatient.teamTransferHistory.map((t, i) => {
                  const from = careTeams.find((c) => c.id === t.fromTeamId);
                  const to = careTeams.find((c) => c.id === t.toTeamId);
                  return (
                    <div key={i} className="bg-cream-dark rounded p-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-light">
                        <span>{from?.name ?? t.fromTeamId}</span>
                        <ArrowRightLeft className="w-3 h-3 text-slate-lighter" strokeWidth={1.5} />
                        <span className="font-medium">{to?.name ?? t.toTeamId}</span>
                      </div>
                      <p className="text-slate-lighter mt-1">
                        {formatDate(t.date)} &mdash; {t.reason}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Session Activity Log */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-slate-lighter" strokeWidth={1.5} />
          <h2 className="font-serif text-base text-navy">Session Activity</h2>
        </div>
        <div className="bg-white border border-rule rounded overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-rule-light text-left">
                <th className="px-5 py-3 text-xs font-medium text-slate-lighter uppercase tracking-wider">Action</th>
                <th className="px-5 py-3 text-xs font-medium text-slate-lighter uppercase tracking-wider">Date &amp; Time</th>
                <th className="px-5 py-3 text-xs font-medium text-slate-lighter uppercase tracking-wider">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {sessionActivity.map((entry) => (
                <tr key={entry.id} className="border-b border-rule-light last:border-0">
                  <td className="px-5 py-3 text-slate">{entry.action}</td>
                  <td className="px-5 py-3 text-slate-light">{formatDateTime(entry.timestamp)}</td>
                  <td className="px-5 py-3 text-slate-lighter font-mono text-xs">{entry.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-lighter mt-2">
          <Tag variant="muted">HIPAA</Tag>{' '}
          All portal access is logged for security and compliance purposes.
        </p>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start">
      <span className="text-slate-lighter flex-shrink-0 w-36">{label}</span>
      <span className="text-slate text-right">{value}</span>
    </div>
  );
}

function TeamMember({ name, title, role }: { name: string; title: string; role: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-slate font-medium">{name}</span>
        <span className="text-slate-lighter ml-2">{title}</span>
      </div>
      <Tag>{role}</Tag>
    </div>
  );
}
