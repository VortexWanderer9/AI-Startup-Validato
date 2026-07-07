# StartupSense AI

Validate a startup idea in under 60 seconds with Groq, Next.js 15, Supabase, Recharts, Framer Motion, and a dark premium dashboard UI.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Add Supabase and Groq credentials to `.env.local`.

4. Run the SQL in [supabase/schema.sql](/home/tyrell-wellick/Projects/Code/AIStartuo/supabase/schema.sql) in your Supabase SQL editor.

5. Start the app:

```bash
npm run dev
```

## Features

- Groq-powered structured startup analysis with streamed progress events.
- Model selection, Founder/Investor/Developer modes, and one-click regeneration.
- Full report covering score, market, personas, competitors, SWOT, monetization, risks, roadmap, pricing, GTM, tech stack, timeline, and verdict.
- Supabase Auth magic links, report history, favorites, public report support, and settings schema.
- PDF export via print, shareable report links, responsive charts, and dark/light theme infrastructure.

## Deployment

Deploy to Vercel, set the variables from `.env.example`, and use Supabase Auth redirect URLs for:

```text
https://your-domain.com/auth/callback
```

