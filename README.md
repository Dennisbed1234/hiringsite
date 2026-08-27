# Hiring Site

A simple U.S.-remote job board for a single company. Lists open positions and
emails you each application directly — no database needed.

## Features

- Job listings defined in `lib/jobs.ts` (edit this file to add/remove openings)
- Individual job pages with an application form
- Applications sent straight to your email via Resend
- Basic honeypot field to filter out simple bots

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Get a free Resend API key: https://resend.com (free tier: 100 emails/day,
   3,000/month — no credit card required to start)

3. Copy `.env.example` to `.env.local` and fill in:
   ```
   RESEND_API_KEY=your_key_here
   HIRING_EMAIL=you@yourcompany.com
   ```

4. Run locally:
   ```
   npm run dev
   ```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Add `RESEND_API_KEY` and `HIRING_EMAIL` as environment variables in
   Vercel project settings.
4. Deploy.

## Adding / editing jobs

Open `lib/jobs.ts` and add an entry to the `jobs` array:

```ts
{
  slug: "unique-url-slug",
  title: "Job Title",
  department: "Team Name",
  type: "Full-time",
  description: "...",
  requirements: ["...", "..."],
}
```

The job automatically gets its own page at `/jobs/unique-url-slug`.

## Sender email note

By default the API route sends from `onboarding@resend.dev` (Resend's shared
test address, works immediately with no setup). Once you're ready to send
from your own domain, verify it in the Resend dashboard and update the
`from` field in `app/api/apply/route.ts`.

## Repo structure

```
hiring-site/
├── app/
│   ├── api/apply/route.ts       # sends application email via Resend
│   ├── jobs/[slug]/
│   │   ├── page.tsx              # job detail page
│   │   └── ApplyForm.tsx         # application form component
│   ├── layout.tsx
│   └── page.tsx                  # job listing home page
├── lib/
│   └── jobs.ts                   # edit this to manage job postings
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```
