# Contribution guidelines

## Change scope

Prefer focused changes that solve one observable problem. Avoid unrelated formatting churn and generated output. Keep UI components separate from persistence and external API logic.

## Before committing

Run the relevant tests and production build. Add regression tests for behavior changes. Update documentation when a change affects setup, data shape, security assumptions or user-visible behavior.

## Review checklist

- Does the change preserve existing behavior outside its scope?
- Are errors and empty states handled?
- Are derived values calculated from a single source of truth?
- Are units and data sources explicit?
- Does the change avoid exposing secrets or private data?

## Prototype honesty

Do not describe demo roles as authentication, simulated coordinates as live tracking, fallback weather as observed conditions, or local incident records as emergency dispatch.