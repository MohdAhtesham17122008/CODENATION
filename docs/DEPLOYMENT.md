# Deployment checklist

## Build

Run `npm ci`, `npm test` and `npm run build` in a clean environment. Review the generated output and resolve warnings that indicate missing assets or broken imports.

## Hosting

The frontend is a Vite static application and can be deployed to a static hosting provider. Configure only the public environment variables required by the browser build. Vite variables are embedded in client assets and must never contain secrets.

## Database

If Supabase is enabled, apply the reviewed schema and policies in a non-production project first. Confirm Row Level Security behavior with each intended role. Do not assume the demo role selector enforces database permissions.

## Post-deployment smoke checks

- Load the dashboard and each navigation module.
- Confirm map tiles and weather requests behave as expected.
- Disconnect the network and verify fallback states are clear.
- Confirm no credentials or private data appear in browser bundles or logs.
- Verify that demo emergency records are not described as real dispatches.