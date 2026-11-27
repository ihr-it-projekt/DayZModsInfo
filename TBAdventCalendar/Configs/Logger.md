# Logger.json

::: tip
File is located in `YourDayZServerProfileFolder\TBMods\Config\TBAdventCalendar\Logger.json`.
This file is **server-only** — Discord Webhook URLs are never transmitted to clients.
:::

## Log Channels

| Channel | CSV File | Covers |
| --- | --- | --- |
| **Door Opened** | `door_opened_log.csv` | Player identity, opened day, rolled reward set, granted items, and completion bonus |
| **Admin Actions** | `admin_log.csv` | Config reloads, live settings changes, and single-day or full player resets |

CSV log files are written to `YourDayZServerProfileFolder\TBMods\Logs\TBAdventCalendar\`.

## Config

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "isInitialized": 1, // Internal flag - do not modify!
    "logDoorOpenedCSV": 1, // 0 = off, 1 = log door openings to CSV
    "logDoorOpenedDiscord": 0, // 0 = off, 1 = send door openings to Discord
    "discordDoorOpenedWebhookURL": "", // Discord Webhook URL for door opening logs
    "logAdminActionCSV": 1, // 0 = off, 1 = log admin actions to CSV
    "logAdminActionDiscord": 0, // 0 = off, 1 = send admin actions to Discord
    "discordAdminActionWebhookURL": "" // Discord Webhook URL for admin action logs
}
```

::: info
Changes to `Logger.json` (including updated Discord Webhook URLs) can be applied live without a server restart by clicking **Reload Config** in the [Admin Menu](../AdminMenu.md).
:::
