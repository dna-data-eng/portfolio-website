# Dan Nyarkoh Andoh | Portfolio

Portfolio site for an aspiring junior data engineer, built with Next.js, TypeScript, and Tailwind CSS.

## What is on the site

- About, experience, skills, and contact details
- Selected data and software projects
- CV and resume viewer (PDF files are served from a Supabase Storage bucket)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create a `.env.local` file in the project root with the Supabase values used to load CV and resume PDFs (never commit it):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

On Vercel, add these under **Settings > Environment Variables**.

The Supabase anon key is public by design. Keep Row-Level Security and Storage policies configured so public visitors can only access files intentionally made public. Never expose a Supabase service-role key in browser code or a `NEXT_PUBLIC_` variable.

## License

Released under the MIT License. See [LICENSE](./LICENSE).
