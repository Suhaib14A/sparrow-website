# Sparrow Clinic website

A static website for Sparrow Clinic, built with Next.js, TypeScript and Tailwind CSS. No server, no database and no forms of its own. Booking uses Cal.com, WhatsApp and phone.

## Run it

Needs Node.js 24.

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything, once |
| `npm run dev` | Opens the site at http://localhost:3000 while you edit |
| `npm run build` | Builds the finished site into `out/` |
| `npm run preview` | Shows the built site at http://localhost:4173 |
| `npm run check:content` | Checks service page length and wording, and lists missing facts |
| `npm run check:site` | Checks the built pages for titles, links, schema and alt text |

## Where things are

- `src/config/clinic.ts`: name, address, phone, hours and every other clinic fact
- `src/config/cal.ts`: Cal.com links and colours
- `src/data/services.ts`: all 16 service pages
- `src/app/`: the pages. `src/components/`: shared parts
- `public/`: images, and `_headers` for hosting

## Publish

First put this folder in a GitHub repository.

### Vercel

1. Sign in at vercel.com, add a new project and import the GitHub repository.
2. Keep the settings it suggests for Next.js, then deploy.
3. In the project's environment variable settings, keep "Automatically expose System Environment Variables" on. The site uses it to learn its own vercel.app address.

### Netlify

1. Sign in at netlify.com and choose to import a project from GitHub.
2. Pick the repository. `netlify.toml` already sets the build command (`npm run build`) and folder (`out`).
3. Deploy. Every later push to `main` publishes again.

### Cloudflare

1. In the Cloudflare dashboard, open Workers & Pages, create an application and import the GitHub repository.
2. Keep the project name `sparrow-website`, so it matches `wrangler.jsonc`.
3. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. `wrangler.jsonc` already points at the `out` folder.
4. Deploy.

### Connect a domain

1. Buy a domain from any registrar.
2. Add it in the domain settings of your Vercel, Netlify or Cloudflare project.
3. Add the DNS records it shows you at your registrar, or move the domain's nameservers as it suggests. HTTPS is set up for you.
4. On Vercel, deploy again and the site picks up the new address. On other hosts, put it in `siteUrl` in `src/config/clinic.ts`, then push.
5. Add the site in Google Search Console and submit `https://your-domain/sitemap.xml`.

## Cal.com settings

The calendar's questions are set in Cal.com, not here. For each event type, open Advanced, then Booking questions.

The privacy policy lists what these forms ask for, so change `src/app/privacy-policy/page.tsx` whenever you change a question.

Cal.com code loads only after a visitor chooses a card on `/book`.
