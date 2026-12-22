# Troubleshooting

## Dependencies fail to install

Use a supported Node.js release and run `npm ci` from the repository root. If the lockfile and package manifest disagree, investigate the dependency change rather than deleting the lockfile blindly.

## Build fails

Run `npm run build` and read the first actionable error. Check import paths, file-name casing and whether a required environment variable is documented.

## Database appears empty

Check the configured Supabase project URL, anon key, table schema and Row Level Security policies. A successful empty query is not proof that the table contains data or that access policies are correct.

## Weather shows fallback

Check network connectivity and the Open-Meteo response. Fallback values are indicative demo estimates, not current measurements.

## Map is blank

Check browser console errors, tile-provider access and the map container's dimensions. Avoid treating sample coordinates as a live location feed.