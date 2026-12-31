# Cloud Computing Cell | AKGEC

Website for Cloud Computing Cell (CCC), the student-led technical community
at Ajay Kumar Garg Engineering College (AKGEC). The existing Next.js website
includes the Home, Team, Events, Register, and Contact Us pages.

## Development

Install dependencies with the project's package manager, then start the
development server:

```bash
pnpm install
pnpm dev
```

The site is available at [http://localhost:3000](http://localhost:3000).

## Production

Run `pnpm build` to validate the production build. The project is configured
for deployment through its existing Vercel project.

On Vercel, enable system environment variables so canonical links and the
sitemap use `VERCEL_PROJECT_PRODUCTION_URL`. Set `NEXT_PUBLIC_SITE_URL` to
override that production origin when a different canonical domain is needed.
Local builds use `http://localhost:3000` unless either value is configured.

The generated sitemap and crawler rules are available at `/sitemap.xml` and
`/robots.txt`.
