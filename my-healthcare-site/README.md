# NYC Home Rehab — Full-Stack Healthcare Website

A complete, production-ready healthcare website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion |
| UI Components | Shadcn/ui, Lucide Icons |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth/Storage | Supabase |
| Booking | Calendly |
| Deployment | Vercel |
| Version Control | GitHub |

---

## Quick Start (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your real values (see Environment Variables section below)
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

---

## Environment Variables

Add these to `.env.local` (never commit this file):

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_CALENDLY_URL` | Your Calendly event link |
| `NEXT_PUBLIC_SITE_URL` | Your domain (e.g. https://yourdomain.com) |
| `NEXT_PUBLIC_SITE_NAME` | Your business name |

---

## Supabase Setup

### Step 1: Create a Supabase project
1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and keys to `.env.local`

### Step 2: Run the database schema
1. Open the Supabase Dashboard
2. Go to **SQL Editor** > **New Query**
3. Copy and paste the contents of `supabase/schema.sql`
4. Click **Run**

This creates all 5 tables, indexes, RLS policies, and seed data.

### Step 3: Verify the setup
Check **Table Editor** — you should see:
- `contact_submissions`
- `booking_requests`
- `newsletter_subscribers`
- `services` (pre-populated with 8 services)
- `testimonials` (pre-populated with 6 testimonials)

---

## Updating Content

### Update services
Edit `supabase/schema.sql` seed data OR go to Supabase **Table Editor > services** and edit rows directly.

### Update testimonials
Go to Supabase **Table Editor > testimonials** and add/edit rows.

### Update contact info and placeholders
Search all files for `// TODO:` comments — every placeholder is clearly marked.

Key files to update:
- `src/app/layout.tsx` — SEO metadata, business name
- `src/components/Navbar.tsx` — logo, phone number
- `src/components/Hero.tsx` — headline, hero image
- `src/components/About.tsx` — about text, stats
- `src/components/WhyChooseUs.tsx` — features list
- `src/components/Contact.tsx` — contact details, Google Maps embed
- `src/components/Footer.tsx` — social links, legal pages

---

## Deployment

### Option A: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [https://vercel.com](https://vercel.com) > Import Project
3. Connect your GitHub repository
4. Add all environment variables from `.env.example`
5. Deploy

### Option B: GitHub Actions (CI/CD)

The `.github/workflows/deploy.yml` file auto-deploys on every push to `main`.

You need these GitHub Secrets:
- `VERCEL_TOKEN` — from Vercel Account Settings > Tokens
- `VERCEL_ORG_ID` — from `.vercel/project.json` after `vercel link`
- `VERCEL_PROJECT_ID` — from `.vercel/project.json`
- All `NEXT_PUBLIC_*` and `SUPABASE_*` env vars

### Custom Domain on Vercel
1. Vercel Dashboard > Your Project > Settings > Domains
2. Add your domain
3. Update DNS records at your registrar:
   - `A record: @ → 76.76.21.21`
   - `CNAME: www → cname.vercel-dns.com`

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, SEO metadata, JSON-LD
│   ├── page.tsx            # Home page (assembles all sections)
│   ├── globals.css         # Global styles, Tailwind layers
│   └── api/
│       ├── contact/        # POST: saves to contact_submissions
│       ├── booking/        # POST: saves to booking_requests
│       └── newsletter/     # POST: saves to newsletter_subscribers
├── components/
│   ├── Navbar.tsx          # Sticky nav with mobile drawer
│   ├── Hero.tsx            # Full-viewport hero section
│   ├── About.tsx           # About section with animated stats
│   ├── Services.tsx        # Services grid (fetched from Supabase)
│   ├── WhyChooseUs.tsx     # Feature grid
│   ├── Testimonials.tsx    # Auto-scrolling carousel (from Supabase)
│   ├── CallToAction.tsx    # CTA banner section
│   ├── Contact.tsx         # Contact form + map
│   ├── Footer.tsx          # Footer with newsletter signup
│   └── BookNowButton.tsx   # Reusable Calendly button
├── lib/
│   ├── supabase.ts         # Client-side Supabase client
│   ├── supabaseAdmin.ts    # Server-side Supabase client (bypasses RLS)
│   └── utils.ts            # Helper utilities
├── types/
│   └── index.ts            # TypeScript interfaces
└── hooks/
    ├── useContact.ts       # Contact form state + submission
    └── useBooking.ts       # Booking form state + submission
```

---

## Adding New Pages

Create a new file at `src/app/page-name/page.tsx`:

```tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page description for SEO',
}

export default function PageName() {
  return <div>Page content</div>
}
```

---

## License

Private. All rights reserved. © 2025 NYC Home Rehab.
