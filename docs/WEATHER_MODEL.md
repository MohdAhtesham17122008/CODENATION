# Weather integration and operations model

## Data source

The weather service requests current conditions and a short forecast from Open-Meteo. It normalizes provider fields into the application's own reading shape so UI components do not depend on raw provider response names.

## Live and fallback states

Every fetch result identifies its source as `LIVE` or `FALLBACK`. Fallback values are deterministic, indicative climate estimates intended to keep the demo legible when the network is unavailable. They are not observations and must remain labelled as estimates.

## Operations window

The service derives one of four operational outcomes: Clear, Marginal, Hazardous or Grounded. It considers wind gusts, apparent temperature (wind chill) and selected low-visibility weather codes. The thresholds are prototype rules, not official aviation, traverse, national polar programme or occupational safety limits.

## Important limitation

Never use this model to approve a flight, vehicle movement, field traverse or outdoor work. Real decisions require current site observations, validated equipment-specific limits and qualified operational judgement. The UI should communicate the reason for a warning rather than presenting a colour or label alone.

## Maintenance

When thresholds or WMO code handling change, update the tests in `tests/weather-logic.test.js` and explain the rationale here. Keep unit conventions explicit: wind speeds are in km/h and temperatures are in °C.
