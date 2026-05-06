# Prompt for Claude Code: MS Urology Patient Communication Portal

## Goal
Build a HIPAA-aware patient communication portal for MS Urology Clinic PLLC, a 7-physician practice in Jackson, Mississippi. This replaces a malfunctioning phone-tree system. It is a low-cost ($5–10/month) secure messaging channel between approved existing patients and clinic staff.

## Aesthetic Direction (Non-negotiable)
Visual target: Mayo Clinic / Cleveland Clinic / Memorial Sloan Kettering — quiet, refined authority of a top-tier academic medical center. Trust comes from restraint, not flash.

- **Typography**: Pair a refined serif for display/headings (Source Serif 4, Tiempos, or Crimson Pro) with a clean humanist sans for UI/body (Inter or similar). No generic system stacks. Set headings with optical sizing where supported.
- **Color**: Warm off-white or cream background (#fdfcf8 family), deep navy or slate-teal as primary (#1a3a52 / #1d4d4d direction), single warm accent for unread/attention states (muted ochre or terracotta — never bright red except for true urgent affordances). No gradients, no purple, no neon, no glassmorphism.
- **Layout**: Generous whitespace, hairline rules instead of heavy borders, asymmetric two-pane reading layouts where appropriate. Negative space is a feature.
- **Motion**: Restrained. Subtle fade-up on mount (one orchestrated entrance). Gentle hover transitions (200–300ms, ease-out). No bouncy springs, no parallax, no decorative animation.
- **Iconography**: Thin-stroke line icons (Lucide is fine). No filled icons except for state changes.
- **Tone of voice in copy**: Warm, formal, addressing patients by surname with honorific. Not chipper. Not corporate. Read like a letter from a physician.

**Do not use**: drop shadows beyond the most subtle, rounded-2xl card stacks, “card on card on card” nesting, emoji in UI, AI-generated illustrations, gradient backgrounds, purple anything, generic “dashboard” patterns. If it looks like a generic SaaS template, it is wrong.

## Functional Scope (MVP)
The portal provides authenticated, asynchronous, secure communication between approved existing patients and clinic staff. The clinic is organized into 7 care teams, each consisting of a Physician, Physician Extender (NP/PA), Nurse, and Scheduler. Patients are assigned to a primary team but may occasionally be transferred between teams for specialized care or coverage. Build these views:

1. **Magic-link landing / sign-in** — phone or email entry, “We just sent you a secure link” confirmation, patient enters portal.
2. **Inbox / message list** — left rail of conversation threads with sender, role, subject, preview, timestamp, unread indicator.
3. **Thread view** — right pane showing the conversation, with reply composer at bottom, attachment affordance, character count optional.
4. **Compose new message** — modal or full pane; patient selects recipient team (1 of 7 teams) and within that team selects the role (Physician, Physician Extender, Nurse, or Scheduler) to route the message appropriately, subject, body, optional attachment.
5. **Profile / account** — read-only patient demographics pulled from EHR, communication preferences (SMS vs email magic link), session activity log (last sign-ins), current assigned team, and team transfer history.
6. **Static informational tiles** in a sidebar or header strip: next appointment, active medications (display-only, links to “Request refill” message workflow), recent visits, current care team.
7. **Sign-out + session timeout warning** — quiet modal at 13 minutes idle, auto-logout at 15 minutes with friendly re-entry path. Staff side is out of scope for this prompt — build patient-facing only. Mock the data.

## Technical Stack
- **Framework**: React (Vite) with TypeScript. No Next.js for this build.
- **Styling**: Tailwind CSS with a custom theme extending the color palette and serif/sans font families. No component libraries that impose their own look (no MUI, no Chakra, no Ant). Headless UI or Radix primitives are acceptable for accessibility, styled to match.
- **Icons**: lucide-react.
- **State**: local React state and context. No Redux, no Zustand for MVP.
- **Routing**: react-router-dom.
- **Mock data**: a single `src/mock/data.ts` file with realistic patient and message fixtures. No real PHI.
- **Accessibility**: WCAG 2.1 AA. Real focus states (visible, considered — not the browser default ring on serif type), keyboard navigation across the inbox/thread split, ARIA on message list, sufficient contrast against the cream background.

## HIPAA-Aware Implementation Notes
This is a UI prototype, but build it as if production is the next step. Specifically:

- Never put PHI in URLs, query strings, or localStorage.
- Session state in memory only; if persistence is needed for the demo, use sessionStorage with a clear note in code comments that it must be replaced with HttpOnly Secure cookies in production.
- Magic-link UX should not reveal PHI in the link delivery. The sign-in flow’s success message should read along the lines of “A secure link has been sent” — never echo back protected information.
- Idle timeout wired in (15 min absolute, 13 min warning) with a real timer, even in the prototype. This is a HIPAA control surface and demoing it matters.
- Audit log placeholder: every authenticated action (open thread, send message, view profile) should call a stub `auditLog(event, resourceId)` function that console-logs in dev. Comment in code that this maps to the production audit pipeline.
- No third-party analytics, no Google Fonts loaded from Google’s CDN in production builds (self-host the fonts) — for the prototype you may use the Google Fonts CDN but leave a `// TODO: self-host fonts for production` comment.
- No external image CDNs for patient content.

## Deliverables
A working Vite + React + TypeScript project with:
```
/src
  /components
    /layout (AppShell, Header, Sidebar, Footer)
    /inbox (ThreadList, ThreadItem, ThreadView, MessageBubble, Composer)
    /auth (MagicLinkRequest, MagicLinkSent, SessionTimeout)
    /profile (ProfileView, ActivityLog, Preferences)
    /shared (Button, IconButton, Tag, Divider, EmptyState)
  /mock (data.ts, types.ts)
  /lib (audit.ts, session.ts, format.ts)
  /styles (globals.css with @font-face if self-hosting)
  /pages (route components)
App.tsx
main.tsx
tailwind.config.ts
package.json
README.md
```

The README should include:
- How to run
- The design system (colors, fonts, spacing scale)
- The HIPAA considerations addressed in the UI layer
- What would change for production (replace mock data with API, self-host fonts, swap sessionStorage for HttpOnly cookies, wire auditLog to the audit pipeline, add the staff side, add MFA for staff)

## Build Order
1. Project scaffold + Tailwind theme + fonts loaded + global typography rules.
2. App shell with header, side nav, content area — empty states only.
3. Inbox list + thread view with mock data — get the typography and spacing right before adding interactivity.
4. Compose flow + reply composer.
5. Magic-link auth screens (request → sent confirmation → mock signed-in landing).
6. Profile, preferences, activity log.
7. Idle timeout warning + sign-out flow.
8. Accessibility pass: keyboard nav, focus states, ARIA, contrast check.
9. README.

## Style References to Internalize
Spend a moment thinking about how Mayo Clinic patient communications, NEJM article layouts, and a well-designed legal-firm website all share a common DNA: serif headings, generous leading, hairline dividers, deep navy or charcoal as the dominant non-