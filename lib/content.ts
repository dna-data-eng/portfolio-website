// Single source of truth for all site copy. Components only render this data.

export const site = {
  name: "Dan Nyarkoh Andoh",
  url: "https://dannyarkohandoh.vercel.app",
  short: "Dan Andoh",
  role: "Aspiring Data Engineer",
  location: "Cape Coast, Ghana",
  email: "ynyarkoh1@gmail.com",
  github: "https://github.com/dna-data-eng",
  linkedin: "https://www.linkedin.com/in/dan-nyarkoh-andoh",
  source: "https://github.com/dna-data-eng/portfolio-website",
};

export type LogLine = { kind: "cmd" | "out" | "ok" | "err"; text: string };

export type WorkItem = {
  title: string;
  status: string;
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
  log?: LogLine[];
};

export const work: WorkItem[] = [
  {
    title: "ETL pipeline for stock price data",
    status: "In progress",
    summary:
      "A Python and SQL pipeline that takes raw stock prices to clean, queryable tables.",
    points: [
      "Extract stage built: reads and validates a 45,088-row dataset covering 14 symbols.",
      "Transform and database load stages are in progress.",
    ],
    stack: ["Python", "pandas", "SQL"],
    href: "https://github.com/dna-data-eng/etl-pipeline-sql-python",
  },
  {
    title: "PostgreSQL administration lab",
    status: "Practice",
    summary:
      "Hands-on practice with the parts of a database that keep data safe and fast.",
    points: [
      "Backup and restore with pg_dump, verified by restoring into a fresh database.",
      "Role-based access control: an analyst role is denied on a restricted table.",
      "Query tuning: after ANALYZE, a query went from 5.209 ms to 0.027 ms.",
    ],
    stack: ["PostgreSQL", "psql", "pg_dump", "EXPLAIN ANALYZE"],
    log: [
      { kind: "cmd", text: "pg_dump -U postgres -d sql_practice -f backup_file.sql" },
      { kind: "cmd", text: "psql -d sql_practice_restored -f backup_file.sql" },
      { kind: "ok", text: "restore verified: tables, views, data intact" },
      { kind: "cmd", text: "SELECT * FROM orders;  -- as analyst_jane" },
      { kind: "err", text: "ERROR: permission denied for table orders (42501)" },
      { kind: "cmd", text: "EXPLAIN ANALYZE SELECT * FROM completed_orders_backup;" },
      { kind: "out", text: "Execution Time: 5.209 ms" },
      { kind: "cmd", text: "ANALYZE completed_orders_backup;" },
      { kind: "out", text: "Execution Time: 0.027 ms" },
    ],
  },
];

export const experience = [
  {
    period: "Sep 2025",
    role: "IT Intern",
    org: "Agricultural Development Bank Ghana, Cape Coast",
    note: "One month. Supported customers with account registration and loan applications, looked up account details in the bank’s Oracle-based core banking system, and checked customer records in Excel for errors.",
  },
  {
    period: "2022 to now",
    role: "Large Format Printing Operator",
    org: "Vision Publicity",
    note: "Vacation work. Operate large-format printers to produce banners and stickers for clients. Worked at the shop from April 2022 to January 2024 and have returned every university vacation since.",
  },
];

export const credentials = [
  { title: "HackerRank SQL (Advanced)", href: "https://www.hackerrank.com/certificates/2ef314d48009" },
  { title: "HackerRank SQL (Intermediate)", href: "https://www.hackerrank.com/certificates/fbda38f21931" },
  { title: "HackerRank SQL (Basic)", href: "https://www.hackerrank.com/certificates/a88c09049b81" },
  { title: "Google AI Professional, Coursera", href: "https://coursera.org/share/ca15e883da6a3a4695bbf5167e3b512f" },
];

export const stack = [
  { label: "Working with", items: "SQL, PostgreSQL, Python, pandas, Git and GitHub, Linux (Ubuntu on WSL2), Next.js, TypeScript, Tailwind CSS" },
  { label: "Also used", items: "Supabase, pgAdmin, SSH, cron, systemctl, Excel, an Oracle-based core banking system (internship)" },
  { label: "Learning", items: "ETL pipelines, Docker, Bash scripting" },
];

// Photos shown in the About section. They rotate automatically.
// To add one: copy the file into /public and add an entry here.
// An entry whose file is missing is skipped, so nothing breaks.
export const portraits = [
  { src: "/profile.jpeg", alt: "Portrait of Dan Nyarkoh Andoh" },
  { src: "/profile-2.jpg", alt: "Dan Nyarkoh Andoh" },
];
