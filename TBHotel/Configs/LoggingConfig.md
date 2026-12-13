# LoggingConfig.json

::: tip
Logging settings are stored in `YourDayZServerProfileFolder\TBMods\Config\TBHotel\LoggingConfig.json`.
Only administrators with `"hotelAdmin": 1` receive the logging configuration from the server — Discord Webhook URLs are never exposed to regular players, and all logging runs strictly server-side.
:::

## Separated Log Channels

TBHotel separates **Player Logs**, **Admin Logs**, and **Manager Logs** into three dedicated CSV folder trees and three dedicated Discord Webhook channels:

### Player Logs (`TBMods\Logs\TBHotel\PlayerLogs\<SteamID|system>\`)

| CSV File | Config Toggles | Covers |
| --- | --- | --- |
| `player_rentals.csv` | `logPlayerRent`, `logPlayerExtend`, `logPlayerCheckout` | Room bookings, extensions, early check-outs, and refunds |
| `player_storage.csv` | `logPlayerStorageIn`, `logPlayerStorageOut` | Storing items into and taking/looting items out of room wardrobes |
| `player_roommates.csv` | `logPlayerRoommates` | Guest Pass roommate additions, removals, and access updates |
| `player_lights.csv` | `logPlayerLights` | Room light console switches (`Off` / `Dim` / `Full` / `All On` / `All Off`) |
| `player_doors.csv` | `logPlayerAutoClose`, `logPlayerDoor` | Auto-close toggles and room/balcony door interactions |
| `player_system.csv` | `logPlayerSystemEvents` | Automated lease expirations, grace-period cleanups, and floor-item cleanups |
| `player_meals.csv` | `logPlayerMeals` | Kitchen meal pickups (warm buffet & fallback) by tenants and roommates (`kitchen_meal_pickup`) |

### Admin Logs (`TBMods\Logs\TBHotel\AdminLogs\<SteamID|system>\`)

| CSV File | Config Toggles | Covers |
| --- | --- | --- |
| `admin_placement.csv` | `logAdminPlacement` | `TBHotelKit` placements, setup adjustments, and hotel deletions |
| `admin_rooms.csv` | `logAdminRoomConfig` | Admin single-room edits, floor bulk apply, and all-room bulk apply |
| `admin_settings.csv` | `logAdminHotelSettings` | Admin per-building settings, economy config, NPC/Music updates, and reloads |
| `admin_global.csv` | `logAdminGlobalConfig` | Global defaults, ingredient catalog, event templates, and blocklist edits |
| `admin_moderation.csv` | `logAdminEvict`, `logAdminClearStorage` | Admin tenant evictions and full/weapon wardrobe wipes |
| `admin_support.csv` | `logAdminDoorAndLights` | Admin door open/close overrides and remote room light toggles |
| `admin_managers.csv` | `logAdminManagers` | Hotel manager assignments (`Steam64-ID`) and office door lock updates |

### Manager Logs (`TBMods\Logs\TBHotel\ManagerLogs\<SteamID|system>\`)

| CSV File | Config Toggles | Covers |
| --- | --- | --- |
| `manager_budget.csv` | `logManagerBudget` | Booking revenue, tax deductions, deposits, withdrawals, and invoice payments |
| `manager_events.csv` | `logManagerEvents` | Daily base/cleaning/vacancy charges, overdue penalties, random/test events & on-site maintenance self-repairs |
| `manager_meals.csv` | `logManagerMeals` | Kitchen catering enable/pricing/meals-per-day, Half/Full-Board menu saves, fridge storage, stove cooking & buffet stocking |
| `manager_rooms.csv` | `logManagerRooms` | Manager single-room edits, floor/hotel bulk apply, evictions, wardrobe clears & room construction upgrades |
| `manager_settings.csv` | `logManagerSettings` | Manager hotel settings, NPC, music, door, light & TV overrides |

## Example `LoggingConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "logPlayerToCSV": 1, // 1 = Enable CSV files under TBMods\Logs\TBHotel\PlayerLogs\
    "logPlayerToDiscord": 0, // 1 = Send Player Logs to Discord
    "discordPlayerWebhookURL": "", // Discord Webhook URL for Player Logs
    "logPlayerRent": 1, // Log new room rentals
    "logPlayerExtend": 1, // Log lease extensions
    "logPlayerCheckout": 1, // Log early check-outs
    "logPlayerStorageIn": 1, // Log storing items in room wardrobes
    "logPlayerStorageOut": 1, // Log taking or looting items from wardrobes
    "logPlayerRoommates": 1, // Log Guest Pass additions/removals
    "logPlayerLights": 0, // Log room light console changes
    "logPlayerAutoClose": 0, // Log tenant auto-close toggles
    "logPlayerDoor": 0, // Log player door open/close actions
    "logPlayerMeals": 1, // Log kitchen meal pickups
    "logPlayerSystemEvents": 1, // Log lease expirations & cleanup events

    "logAdminToCSV": 1, // 1 = Enable CSV files under TBMods\Logs\TBHotel\AdminLogs\
    "logAdminToDiscord": 0, // 1 = Send Admin Logs to Discord
    "discordAdminWebhookURL": "", // Discord Webhook URL for Admin Logs
    "logAdminPlacement": 1, // Log hotel placement, height/yaw adjustments, and deletions
    "logAdminRoomConfig": 1, // Log admin room config saves and bulk applies
    "logAdminHotelSettings": 1, // Log admin building settings updates & reloads
    "logAdminGlobalConfig": 1, // Log global defaults & blocklist edits
    "logAdminEvict": 1, // Log admin tenant evictions
    "logAdminClearStorage": 1, // Log admin wardrobe clears (all / weapons)
    "logAdminDoorAndLights": 1, // Log admin door overrides & remote light toggles
    "logAdminManagers": 1, // Log manager assignments & office door lock changes

    "logManagerToCSV": 1, // 1 = Enable CSV files under TBMods\Logs\TBHotel\ManagerLogs\
    "logManagerToDiscord": 0, // 1 = Send Manager Logs to Discord
    "discordManagerWebhookURL": "", // Discord Webhook URL for Manager Logs
    "logManagerBudget": 1, // Log booking credits, tax deductions, deposits, withdrawals & invoice payments
    "logManagerEvents": 1, // Log daily base/cleaning/vacancy charges, penalties & random/test events
    "logManagerMeals": 1, // Log kitchen catering prices & Half/Full-Board menu composer saves
    "logManagerRooms": 1, // Log manager room edits, bulk applies, evictions & wardrobe clears
    "logManagerSettings": 1 // Log manager hotel settings, NPC, music, door, light & TV overrides
}
```

## Testing Discord Webhooks In-Game

Open the **Manager Office PC** Admin Menu → **Tab 4 (Logging & Discord)**, paste a webhook URL into **Player Logs**, **Admin Logs**, or **Manager Logs**, and click **Send Test**. The server appends `?wait=true` to the webhook request, sends a test embed, and reports the live HTTP result back to your screen.
