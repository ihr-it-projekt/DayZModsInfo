# Admin Menu

Administrators with `"adventCalendarAdmin": 1` in [AdminConfig.json](../GlobalConfigs/AdminConfig.md) see the **Shield** icon in the left navigation rail of the Advent Calendar menu.

## Header Controls

- **Server Status Bar**: Displays the current authoritative server date, active event window (`EventMonth/StartDay-EndDay`), and whether `DebugOverrideDay` is currently active.
- **Reload Config**: Reloads both `AdventCalendarConfig.json` and `Logger.json` from disk without restarting the server and pushes the updated configuration to all connected players.

## Players Tab

Manage individual player progress directly in-game:

- **Player List & Search**: Automatically loads all online players and all saved player records (`TBMods\Data\TBAdventCalendar\Players\*.json`). Type a player name or DayZ ID to filter live, then click any player to view their details (Season Year, opened count, completion bonus status, and a breakdown of each opened door with date and reward set).
- **Reset Day (`1–24`)**: Resets **only the specified door** for the selected player and clears `CompletionBonusClaimed`. The change is saved immediately and synced live if the player is online.
  - If the reset door is **today** (or in the past with `AllowCatchUp = 1`), it becomes **READY** again.
  - If the reset door is in the **past** and `AllowCatchUp = 0` (exact calendar day only), it becomes **MISSED**.
- **Reset All Doors**: Clears all opened doors (`0 / 24`) and resets `CompletionBonusClaimed` for the selected player.

## Config Settings Tab

Edit all global settings from [AdventCalendarConfig.json](./Configs/AdventCalendarConfig.md) live without touching JSON files:

- **Toggles**: `Enabled`, `UseUTC`, `AllowCatchUp`, `HideRewardsBeforeOpen`, `ShowLoginReminder`.
- **Numeric Fields**: `EventMonth`, `StartDay`, `EndDay`, `MaxCatchUpDays`, `DebugOverrideDay`.
- **Save Settings**: Validates values on the server, saves `AdventCalendarConfig.json`, logs the change, and broadcasts the new settings to all connected clients immediately.
