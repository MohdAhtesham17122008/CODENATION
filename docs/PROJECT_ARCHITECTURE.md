# Project architecture

## Overview

Polar Command Center is a React 18 application built with Vite. It is a prototype operations console for a fictional polar expedition programme. Its dashboard, logistics, personnel, map, weather and emergency screens share application state through React context.

## Main layers

- **Pages** in `src/pages/` render module-specific screens.
- **Components** in `src/components/` provide reusable panels, tables, badges and status displays.
- **Store** in `src/store/` coordinates session-like demo role state and shared application data.
- **Services** in `src/services/` isolate persistence and external API access from the UI.
- **Libraries** in `src/lib/` contain shared formatting, navigation, role and status definitions.
- **Demo data** in `src/data/demoData.js` provides sample records for the prototype.

## Data flow

A page calls a context action. The context delegates persistence to a service. The service maps the in-memory record to an explicit database column allowlist and calls the shared database adapter. When Supabase is not configured, the prototype can continue with local/demo behavior as described by the application UI.

## External data

Weather data is requested through `src/services/weatherService.js` from Open-Meteo. The service labels live results and fallback estimates separately. Coordinates and operational positions in the prototype must not be represented as verified live tracking.

## Security boundary

The role selector is a demonstration feature, not authentication or authorization. Client-side control visibility is not a security boundary. A production deployment must add verified identity, server-side authorization and database Row Level Security policies before handling real operational or personal data.
