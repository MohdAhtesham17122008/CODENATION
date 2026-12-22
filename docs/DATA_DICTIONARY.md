# Core data dictionary

This guide describes the prototype's logical entities. The authoritative column definitions remain in `supabase/schema.sql` and the service allowlists in `src/services/`.

| Entity | Purpose | Notes |
| --- | --- | --- |
| Expeditions | Planned and active field programmes | Includes dates, team size, progress and status. |
| Personnel | Fictional roster entries | Position fields are demo values, not live GPS. |
| Cargo | Supply consignments | Delay reason is retained when provided. |
| Inventory | Station stock records | Low-stock state is derived from quantity and minimum quantity. |
| Emergencies | Incident records | Acknowledgement and resolution timestamps support response reporting. |

## Derived values

Do not persist a second copy of a value that can be calculated reliably from source fields. For example, stock status is derived from quantity and minimum quantity in `src/lib/statuses.js`.

## Demo data

Records in the prototype are fictional. Never interpret sample personnel, coordinates, contact fields or incident details as real-world information.