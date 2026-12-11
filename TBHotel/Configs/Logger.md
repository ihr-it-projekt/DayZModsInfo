# Logger (`GlobalConfig.json`)

::: tip
Logging settings are stored in `YourDayZServerProfileFolder\TBMods\Config\TBHotel\GlobalConfig.json`.
Only administrators with `"hotelAdmin": 1` receive the logging configuration from the server — Discord Webhook URLs are never exposed to regular players, and all logging runs strictly server-side.
:::

## Separated Log Channels

TBHotel separates **Player Logs** and **Admin Logs** into dedicated CSV folder trees and dedicated Discord Webhook channels:

### Player Logs (`TBMods\Logs\TBHotel\PlayerLogs\<SteamID|system>\`)

| CSV File | Config Toggles | Covers |
| --- | --- | --- |
| `player_rentals.csv` | `logPlayerRent`, `logPlayerExtend`, `logPlayerCheckout` | Room bookings, extensions, early check-outs, and refunds |
| `player_storage.csv` | `logPlayerStorageIn`, `logPlayerStorageOut` | Storing items into and taking/looting items out of room wardrobes |
| `player_roommates.csv` | `logPlayerRoommates` | Guest Pass roommate additions, removals, and access updates |
| `player_lights.csv` | `logPlayerLights` | Room light console switches (`Off` / `Dim` / `Full` / `All On` / `All Off`) |
| `player_doors.csv` | `logPlayerAutoClose`, `logPlayerDoor` | Auto-close toggles and room/balcony door interactions |
| `player_system.csv` | `logPlayerSystemEvents` | Automated lease expirations, grace-period cleanups, and floor-item cleanups |

### Admin Logs (`TBMods\Logs\TBHotel\AdminLogs\<SteamID>\`)

| CSV File | Config Toggles | Covers |
| --- | --- | --- |
| `admin_placement.csv` | `logAdminPlacement` | `TBHotelKit` placements, setup adjustments, and hotel deletions |
| `admin_rooms.csv` | `logAdminRoomConfig` | Single-room edits, floor bulk apply, and all-room bulk apply |
| `admin_settings.csv` | `logAdminHotelSettings` | Per-building settings updates and config hot-reloads |
| `admin_global.csv` | `logAdminGlobalConfig` | Global defaults and blocked-container list edits |
| `admin_moderation.csv` | `logAdminEvict`, `logAdminClearStorage` | Tenant evictions and full/weapon wardrobe wipes |
| `admin_support.csv` | `logAdminDoorAndLights` | Admin door open/close overrides and remote room light toggles |

## Logging Fields in `GlobalConfig.json`

```json lines
{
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
    "logPlayerSystemEvents": 1, // Log lease expirations & cleanup events

    "logAdminToCSV": 1, // 1 = Enable CSV files under TBMods\Logs\TBHotel\AdminLogs\
    "logAdminToDiscord": 0, // 1 = Send Admin Logs to Discord
    "discordAdminWebhookURL": "", // Discord Webhook URL for Admin Logs
    "logAdminPlacement": 1, // Log hotel placement, height/yaw adjustments, and deletions
    "logAdminRoomConfig": 1, // Log room config saves and bulk applies
    "logAdminHotelSettings": 1, // Log building settings updates & reloads
    "logAdminGlobalConfig": 1, // Log global defaults & blocklist edits
    "logAdminEvict": 1, // Log admin tenant evictions
    "logAdminClearStorage": 1, // Log admin wardrobe clears (all / weapons)
    "logAdminDoorAndLights": 1 // Log admin door overrides & remote light toggles
}
```

## Testing Discord Webhooks In-Game

Open the Lobby Cash Register Admin Menu → **Tab 4 (Logging & Discord)**, paste a webhook URL into **Player Logs** or **Admin Logs**, and click **Send Test**. The server appends `?wait=true` to the webhook request, sends a test embed, and reports the live HTTP result back to your screen.
