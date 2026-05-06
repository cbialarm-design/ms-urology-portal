import { NavLink } from 'react-router-dom';
import {
  Inbox,
  PenSquare,
  User,
  Calendar,
  Pill,
  Clock,
  Users,
} from 'lucide-react';
import { nextAppointment, medications, recentVisits, careTeams, currentPatient } from '../../mock/data';
import { formatDate } from '../../lib/format';
import { Divider } from '../shared/Divider';

const navItems = [
  { to: '/inbox', icon: Inbox, label: 'Inbox' },
  { to: '/compose', icon: PenSquare, label: 'New Message' },
  { to: '/profile', icon: User, label: 'My Profile' },
];

function NavItem({ to, icon: Icon, label }: typeof navItems[number]) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 text-sm rounded no-underline transition-colors duration-200 ${
          isActive
            ? 'bg-cream-dark text-navy font-medium'
            : 'text-slate-light hover:text-navy hover:bg-cream-dark'
        }`
      }
    >
      <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
      {label}
    </NavLink>
  );
}

export function Sidebar() {
  const primaryTeam = careTeams.find((t) => t.id === currentPatient.primaryTeamId);

  return (
    <aside className="w-64 border-r border-rule bg-cream flex flex-col flex-shrink-0 overflow-y-auto">
      {/* Navigation */}
      <nav className="p-3 space-y-0.5" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </nav>

      <Divider className="mx-4" />

      {/* Informational tiles */}
      <div className="p-4 space-y-5 text-xs flex-1">
        {/* Next Appointment */}
        <div>
          <div className="flex items-center gap-2 text-slate-lighter font-medium uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
            Next Appointment
          </div>
          <p className="text-slate font-medium">{formatDate(nextAppointment.date)}</p>
          <p className="text-slate-light">{nextAppointment.time} &middot; {nextAppointment.type}</p>
          <p className="text-slate-lighter">{nextAppointment.provider}</p>
        </div>

        {/* Medications */}
        <div>
          <div className="flex items-center gap-2 text-slate-lighter font-medium uppercase tracking-wider mb-2">
            <Pill className="w-3.5 h-3.5" strokeWidth={1.5} />
            Medications
          </div>
          {medications.map((med) => (
            <div key={med.id} className="mb-1.5">
              <p className="text-slate font-medium">{med.name} {med.dosage}</p>
              <p className="text-slate-lighter">{med.frequency}</p>
            </div>
          ))}
        </div>

        {/* Recent Visits */}
        <div>
          <div className="flex items-center gap-2 text-slate-lighter font-medium uppercase tracking-wider mb-2">
            <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
            Recent Visits
          </div>
          {recentVisits.map((v) => (
            <div key={v.id} className="mb-1.5">
              <p className="text-slate font-medium">{formatDate(v.date)}</p>
              <p className="text-slate-lighter">{v.type}</p>
            </div>
          ))}
        </div>

        {/* Care Team */}
        {primaryTeam && (
          <div>
            <div className="flex items-center gap-2 text-slate-lighter font-medium uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
              Care Team
            </div>
            <p className="text-slate font-medium">{primaryTeam.physician.name}</p>
            <p className="text-slate-lighter">{primaryTeam.physician.title}</p>
            <p className="text-slate-light mt-1">{primaryTeam.physicianExtender.name}, {primaryTeam.physicianExtender.title}</p>
            <p className="text-slate-light">{primaryTeam.nurse.name}, {primaryTeam.nurse.title}</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-rule">
        <p className="text-[10px] text-slate-lighter leading-relaxed">
          MS Urology Clinic PLLC &middot; Jackson, Mississippi
        </p>
        <p className="text-[10px] text-slate-lighter">
          This is a secure patient communication portal.
        </p>
      </div>
    </aside>
  );
}
