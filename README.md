# Dan Nyarkoh Andoh | Portfolio

Personal portfolio of a final-year Computer Science student at the University of Cape Coast, Ghana, looking for data engineering and software internships and entry-level roles.

Built with Next.js, TypeScript and Tailwind CSS.

**Live site:** https://dannyarkohandoh.vercel.app

## What is on the site

- **Selected work:** an ETL pipeline for stock price data (in progress) and a PostgreSQL administration lab (backup and restore, role-based access, query tuning).
- **Experience:** an IT internship at Agricultural Development Bank Ghana and vacation work in print production, plus SQL and AI credentials with verification links.
- **About:** a short bio, a stack list, and a profile photo that rotates between photos.
- **Contact:** a direct email link with a copy button, plus LinkedIn and GitHub.
- **Résumé and CV:** PDF links that open in a new tab. The files are served from a Supabase Storage bucket.

## Tech stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS 3 with CSS variables for light and dark themes
- Supabase Storage for the Résumé and CV PDFs
- Fonts through `next/font`: Newsreader, Inter and JetBrains Mono
- Deployed on Vercel

## Project structure

```
app/          Layout, page, global styles, favicon and app icons
components/   Header, Intro, Work, Experience, About, Contact, Section,
              PortraitRotator, CopyEmail
lib/          content.ts (all site copy) and supabase.ts (lazy client)
public/       Profile photos and the header logo
```

## Updating the content

All text lives in `lib/content.ts`. Components only render that data, so you can change the site without touching layout code.

- **Projects, experience, credentials, stack:** edit the `work`, `experience`, `credentials` and `stack` lists.
- **Contact details and links:** edit the `site` object.
- **Profile photos:** copy the image into `public/` and add an entry to `portraits`. The photos fade between each other every 6 seconds (change `INTERVAL_MS` in `components/PortraitRotator.tsx`). An entry whose file is missing is skipped.
- **Résumé and CV:** upload `resume.pdf` and `cv.pdf` to the public Supabase bucket named `Documents`, using the same file names. Browsers may cache the old file for a while.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run lint` and `npm run build`.

## Environment variables

Create a `.env.local` file in the project root with the Supabase values used to build the Résumé and CV links (never commit it):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

On Vercel, add these under **Settings > Environment Variables**.

If the variables are missing, the Résumé and CV buttons are hidden and the rest of the site still works.

The Supabase anon key is public by design. Keep Row-Level Security and Storage policies configured so public visitors can only access files intentionally made public. Never expose a Supabase service-role key in browser code or a `NEXT_PUBLIC_` variable.

## Design and engineering notes

- **Content separated from presentation:** one data file feeds every section.
- **Server components by default:** client code is limited to the header (active section), the photo rotator and the copy-email button.
- **Accessibility:** skip link, visible focus states, `aria-current` on the active nav item, keyboard-operable controls, and no auto-rotation when the visitor prefers reduced motion. Light and dark themes follow the system setting.
- **Resilience:** a missing photo or missing Supabase variables degrades gracefully instead of breaking the page.
- **Lightweight:** no icon fonts or animation libraries.
- **Discoverability:** page metadata, Open Graph tags and Person structured data.

## License

Released under the MIT License. See [LICENSE](./LICENSE).
