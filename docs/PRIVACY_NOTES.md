# Privacy notes

This repository is a prototype and its sample records are intended to be fictional. Do not commit real personal information, health details, private contact numbers, access tokens or precise sensitive locations.

When testing with a database, use synthetic records and a separate development project. Restrict access using Row Level Security and least-privilege credentials. Remove test data when it is no longer needed.

Browser storage and client-side configuration are not secure storage for secrets. Treat every value bundled into a Vite build as publicly readable.

Before any production use, complete a privacy review, define data retention and deletion behavior, and document who is allowed to access each data category.