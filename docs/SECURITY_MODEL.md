# Security model and limitations

## Current prototype

The role selector in this application is a demo role selector. It does not verify a password, establish a trusted identity or protect an API. Hiding a button in React is a usability control only; a user can still call an exposed endpoint directly.

The browser may contain public client configuration such as a Supabase project URL and anon key. These values are not substitutes for database policies. Never place service-role keys, database passwords or private tokens in client-side variables or committed files.

## Production requirements

Before using real personnel, expedition or incident data:

1. Integrate a supported identity provider (for example, Supabase Auth).
2. Verify the caller's identity on every server-side operation.
3. Enforce role and record-level permissions on the server, not only in the UI.
4. Enable and test Row Level Security for every exposed table.
5. Keep privileged credentials in server-side secret storage.
6. Audit sensitive reads and writes and define a retention policy.
7. Use HTTPS and validate all input at trust boundaries.

## Data classification

The repository's sample records are fictional demo data. Do not replace them with real personnel details, medical information, satellite phone numbers or precise operational coordinates unless the production security and privacy controls have been reviewed.

## Reporting

A local emergency record in this prototype is not an SMS, satellite alert, emergency call or rescue dispatch. Do not rely on this demo console for real-world emergency communications.
