# StudyBoost — starter prototype

A colorful Romanian student dashboard prototype built with Next.js and React.

## Run locally

1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## What works in this prototype

- Responsive dashboard navigation.
- Focus timer UI.
- PDF file picker and local in-memory material list (files are **not uploaded to a server**).
- Placeholder pages for flashcards, AI quizzes, planner and progress.
- Boosty unicorn mascot concept and 15-minute daily streak rule shown in the UI.

## What is not connected yet

This is a front-end prototype, not a production SaaS. Authentication, persistent file storage, PDF text extraction/OCR, AI generation, server-side streak calculation, subscription billing, email, and GDPR/legal flows still need implementation and testing.

## Suggested integration order

1. Create a Supabase project; configure Auth, private Storage bucket `study-materials`, and run `supabase/schema.sql`.
2. Add server-side PDF extraction (including OCR for scanned PDFs), validate file type/size/page limits, and store extracted text privately.
3. Add a server-side AI endpoint that returns structured flashcards, MCQs, summaries and explanations grounded in extracted material. Let students review/edit generated content before saving.
4. Record verified active study sessions server-side. Award one daily streak credit after 15 active minutes; use the user's configured timezone and make daily awarding idempotent.
5. Integrate Stripe or a Romanian payment provider such as NETOPIA, with verified webhooks and subscription entitlement checks.
6. Add account deletion/export, retention policy, privacy notice, terms, cookie handling where applicable, and payment invoices.

Never put `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, or payment secrets in client-side code or `NEXT_PUBLIC_` variables.
