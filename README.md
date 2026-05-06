# MS Urology Clinic — Patient Communication Portal

A HIPAA-aware patient communication portal for MS Urology Clinic PLLC, a 7-physician urology practice in Jackson, Mississippi. This replaces a legacy phone-tree system with secure, asynchronous messaging between approved patients and clinic care teams.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To sign in, enter any phone number or email and click "Send secure link," then click "Open portal (demo)" on the confirmation page.

## Design System

### Typography

- **Display / Headings**: Source Serif 4 (serif) — refined, optical sizing-aware, weighted 300–700
- **Body / UI**: Inter (sans-serif) — clean humanist sans, weighted 300–600
- Headings use `letter-spacing: -0.01em` and `line-height: 1.3`

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#fdfcf8` | Page background |
| `cream-dark` | `#f5f3ed` | Active nav, hover states |
| `navy` | `#1a3a52` | Primary text, headings, buttons |
| `navy-light` | `#2a5070` | Hover states |
| `slate` | `#2d3748` | Body text |
| `slate-lighter` | `#718096` | Secondary text, labels |
| `ochre` | `#c17f3e` | Unread indicators, attention states |
| `rule` | `#e2dfd8` | Hairline dividers, borders |
| `danger` | `#c53030` | Error/urgent states only |

### Spacing

Tailwind's default 4px scale, extended with `spacing-88` (22rem) for the thread list width.

### Motion

- Single `fade-up` entrance animation (400ms ease-out)
- Hover/focus transitions: 200ms ease-out
- No bouncy springs, no parallax, no decorative animation

### Iconography

Lucide React — thin-stroke (1.5px) line icons throughout.

## HIPAA Considerations Addressed in the UI Layer

1. **No PHI in URLs or query strings** — Magic link flow uses `navigate()` state, not URL params. Thread IDs are opaque.

2. **Session state in memory only** — Auth state is held in React context (in-memory), never persisted to `localStorage` or `sessionStorage`.

3. **Magic link UX** — The confirmation page reads "A secure link has been sent" — it never echoes back the patient's phone number or email address.

4. **Idle timeout** — Real timer wired in: 13-minute warning modal, 15-minute automatic sign-out. Activity resets the timer; once the warning appears, only explicit "Continue session" resets it.

5. **Audit logging** — Every authenticated action (`thread.open`, `message.reply`, `message.compose`, `profile.view`, `session.sign_in`, `session.sign_out`) calls `auditLog()` which currently logs to the console with timestamps and resource IDs.

6. **No third-party analytics** — No tracking scripts, no external pixels.

7. **Font loading** — Google Fonts CDN is used for the prototype with a `TODO` comment to self-host in production.

8. **No external image CDNs** — All assets are local.

## What Changes for Production

| Area | Prototype | Production |
|---|---|---|
| **Authentication** | In-memory state + mock magic link | HttpOnly Secure cookies, real magic-link token generation/validation, rate limiting |
| **Data** | `src/mock/data.ts` | REST API or GraphQL backed by EHR integration |
| **Audit logging** | `console.log()` | Persistent, tamper-evident audit pipeline with 6-year retention |
| **Fonts** | Google Fonts CDN | Self-hosted `@font-face` declarations (no external requests) |
| **Session management** | React context | Server-side sessions with HttpOnly Secure SameSite cookies |
| **Staff portal** | Out of scope | Full staff-facing message management, triage, and response interface |
| **MFA** | Not implemented | Required for staff access; optional for patients per policy |
| **Encryption** | N/A (no real data) | TLS 1.3 in transit, AES-256 at rest for all PHI |
| **BAA** | N/A | Business Associate Agreements with all service providers |

## Project Structure

```
src/
  components/
    layout/    — AppShell, Header, Sidebar
    inbox/     — ThreadList, ThreadItem, ThreadView, MessageBubble, Composer
    auth/      — MagicLinkRequest, MagicLinkSent, SessionTimeout
    profile/   — ProfileView
    shared/    — Button, IconButton, Tag, Divider, EmptyState
  mock/        — data.ts (fixtures), types.ts (TypeScript interfaces)
  lib/         — audit.ts, session.ts, format.ts, AuthContext.tsx
  pages/       — InboxPage, ComposePage, ProfilePage
```

## Tech Stack

- React 19 + TypeScript (Vite)
- Tailwind CSS v4 (CSS-based theme)
- react-router-dom v7
- lucide-react icons
- No component libraries — all components are custom-built

---

MS Urology Clinic PLLC · Jackson, Mississippi
