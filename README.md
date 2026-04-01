# Winalia

Competitive gaming platform built with Next.js 16 and Supabase.

## Monorepo Structure

```
winalia/
├── apps/
│   ├── web/      # Main Next.js frontend (Vercel)
│   └── admin/    # Admin panel (planned)
├── supabase/     # Database migrations & edge functions
└── scripts/      # Build scripts (badge generation)
```

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint

# E2E tests
npm run test:e2e
```

## Apps

### Web (`apps/web`)
Main user-facing application with:
- **Marketing pages**: Home, About, Referral, Affiliate, VIP, etc.
- **Auth pages**: Login, Signup, Password reset
- **App pages**: Dashboard, Cash Matches, Ranked, Shop, Profile, etc.

### Admin (`apps/admin`)
Admin dashboard (planned) for:
- User management
- Match moderation
- Analytics

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Animation**: Framer Motion
- **Forms**: React Hook Form + Zod
- **State**: TanStack Query
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## Environment Setup

Copy the example env file:
```bash
cp apps/web/.env.example apps/web/.env.local
```

See `PRODUCTION_CHECKLIST.md` for deployment requirements.

## Documentation

- `PRODUCTION_CHECKLIST.md` - Deployment checklist
- `SUPABASE_HEADER_REQUIREMENTS.md` - Backend integration specs
- `apps/web/README.md` - Frontend details
