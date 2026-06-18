# NomadAI Planner - AI Travel Planner SaaS

A Next.js 15 + TypeScript AI Travel Planner SaaS starter with Clerk auth, Prisma PostgreSQL, Gemini itinerary generation, credits tracking, and modern Tailwind UI.

## Requirements

- Node.js 20+
- PostgreSQL database from Supabase or Neon
- Clerk account with Google login enabled
- Google Gemini API key

## Setup

1. Extract the zip.
2. Open terminal inside the project folder.
3. Install packages:

```bash
npm install
```

4. Copy environment file:

```bash
copy .env.example .env.local
```

On Mac/Linux:

```bash
cp .env.example .env.local
```

5. Add your actual keys inside `.env.local`:

```env
DATABASE_URL="your_neon_or_supabase_postgres_url"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
GEMINI_API_KEY="your_gemini_api_key"
```

6. Generate Prisma client:

```bash
npx prisma generate
```

7. Push/migrate database:

```bash
npx prisma migrate dev --name init
```

8. Start app:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Important Notes

- Free users get 3 credits by default.
- Each generated trip reduces credits by 1.
- Stripe button is a placeholder component and can be connected later.
- Booking links are generated programmatically.
