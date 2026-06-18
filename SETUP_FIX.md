# Fix: Missing environment keys

This project needs a real `.env.local` file in the project root. The file must be beside `package.json`, not inside `app`, not inside `src`, and not named `.env.example`.

## 1. Create `.env.local`

Copy `.env.example` to `.env.local` and fill your real keys:

```env
DATABASE_URL="your_neon_or_postgres_database_url"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/dashboard"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/dashboard"
GEMINI_API_KEY="your_gemini_api_key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
STRIPE_SECRET_KEY="placeholder"
NEXT_PUBLIC_STRIPE_PRICE_ID="placeholder"
```

## 2. Run database migration

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open: http://localhost:3000

## 3. Important

The original zip had real-looking API keys inside `.env.example`. Rotate/recreate those Clerk, Gemini, and database keys before pushing to GitHub. Never commit `.env.local`.

## 4. Fixed in this version

- Replaced the invalid `TaxiFront` lucide icon with `CarFront`.
- Removed real-looking secrets from `.env.example`.
- Added this setup file for GitHub.
