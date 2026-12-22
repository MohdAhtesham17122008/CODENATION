# Testing and validation

## Requirements

Use a supported Node.js release and npm. Install dependencies from the lockfile before running checks.

## Commands

```bash
npm ci
npm test
npm run build
```

- `npm test` runs the Node.js built-in test runner against the helper and service tests in `tests/`.
- `npm run build` creates the production Vite bundle.

## Test scope

The test suite covers formatting helpers, status vocabulary, database error descriptions, role validation, navigation lookup, weather decision helpers and database row mappers. It does not replace browser-based end-to-end testing, live Supabase integration testing or operational validation.

## Before opening a pull request

1. Run the tests and production build locally.
2. Check the browser console for runtime errors.
3. Verify the app with and without configured Supabase variables.
4. Confirm that fallback weather data is visibly labelled as fallback data.
5. Never commit real credentials, private notes or generated dependency/build folders.
