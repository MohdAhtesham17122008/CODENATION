# Local development setup

## Prerequisites

- Node.js and npm
- Git
- A modern browser

## Install and run

```bash
git clone https://github.com/MohdAhtesham17122008/CODENATION.git
cd CODENATION
npm ci
npm run dev
```

Vite prints the local URL after startup. Open that address in a browser.

## Optional Supabase configuration

Copy the documented example environment file to a local environment file and fill only the public project URL and anon key required by the client. Never use a service-role key in a Vite variable. Keep local environment files untracked.

## Verify

Run `npm test` and `npm run build` before sharing changes. The demo can show sample data when a database is not configured; that does not mean persistence is active.