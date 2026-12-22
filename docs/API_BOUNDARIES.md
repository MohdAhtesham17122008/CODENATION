# Service and API boundaries

## Frontend services

The page layer should call shared context actions rather than embedding database queries in components. Table-specific services define the table name and permitted columns, then delegate persistence to `src/services/db.js`.

## Weather provider

Only `src/services/weatherService.js` should build Open-Meteo requests and normalize provider responses. UI components consume the normalized shape and the explicit source marker.

## Serverless chat endpoint

The repository includes an API handler under `api/chat.js`. Review its input validation, provider configuration, request limits and error handling before deployment. Keep provider credentials in server-side environment configuration; never expose them through Vite client variables.

## Trust boundaries

Client-side validation improves usability but cannot protect an API. Any future write endpoint must authenticate the caller, authorize the operation and validate data on the server.