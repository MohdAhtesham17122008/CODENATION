# Contributing to Polar Command Center

This repository contains a React + Vite prototype. Keep changes focused and make sure the demo remains usable without optional Supabase credentials.

## Local setup

1. Install Node.js 22 or newer.
2. Install dependencies with `npm ci`.
3. Copy `.env.example` to `.env` only if you want to connect a Supabase project.
4. Start the development server with `npm run dev`.

## Before opening a pull request

Run the checks in this order:

```bash
npm test
npm run build
```

The unit tests use Node's built-in test runner. Test files live in `tests/` and use the `.test.js` suffix.

## Code organisation

- `src/pages/` contains the main operational screens.
- `src/components/` contains reusable interface elements.
- `src/lib/` contains formatting, role, navigation and status helpers.
- `src/services/` contains database and external API access.
- `src/store/` contains shared application state.
- `src/data/` contains fictional demonstration records.

## Safety and data

- Never commit `.env`, `.env.local`, access tokens, service-role keys or database passwords.
- Keep browser-visible Supabase values limited to the public anon key; never put a service-role key in a `VITE_` variable.
- The role picker is a demonstration UI, not production authentication.
- Use fictional records in screenshots, fixtures and tests.
- Do not describe simulated coordinates as live GPS data.

## Commit guidance

Prefer small commits that explain one change, for example:

- `test: cover inventory status helpers`
- `fix: handle missing weather readings`
- `docs: clarify local setup steps`

Avoid committing generated output such as `dist/` or dependency folders.
