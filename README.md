# Dan Nyarkoh Andoh | Portfolio

Portfolio site for an aspiring junior database administrator, built with Next.js, Tailwind CSS, and Supabase (PostgreSQL).

## What is on the site

- About, experience, skills, and contact details
- A small database project: weather readings for a configurable city (Cape Coast by default) are fetched from OpenWeatherMap through an API route and stored in a PostgreSQL table
- CV and resume viewer (PDF files are served from a Supabase storage bucket)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values (never commit `.env.local`):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENWEATHER_API_KEY=
WEATHER_CITY=            # optional, defaults to Cape Coast,GH
```

On Vercel, add the same variables under **Settings > Environment Variables**.

## Notes

- The Supabase anon key is public by design, so access to the `weather_logs` table should be controlled with Row-Level Security policies.
- The site is deployed on Vercel.

## License

Released under the MIT License. See [LICENSE](./LICENSE).
