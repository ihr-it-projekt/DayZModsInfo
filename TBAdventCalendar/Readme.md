# TBAdventCalendar

![TBAdventCalendar](./Images/TBAdventCalendarLogo.png)

A festive, server-authoritative **24-Door Advent Calendar** mod for DayZ Standalone. Players open one calendar door per day in December (or any configured event window) through a custom dark-slate & gold UI with 3D item previews, reveal animations, and optional catch-up rules.

## Features

- **24 Configurable Calendar Doors**: Each day supports a custom title, festive icon from `TBIconsClient`, highlight framing (e.g. St. Nicholas Day & Christmas Eve), and one or more weighted `RewardVariations`.
- **Server-Authoritative & Anti-Exploit**: All date checks, catch-up rules, reward rolls, and persistence run strictly on the server (`$profile:TBMods\Data\TBAdventCalendar\Players\`). Relogging or client tampering cannot duplicate or re-roll rewards.
- **Exact Day or Catch-Up Mode**: By default, each door can only be opened on its matching calendar day (`AllowCatchUp = 0`). Admins can enable catch-up (`AllowCatchUp = 1`) with an optional day limit (`MaxCatchUpDays`) directly via JSON or in-game.
- **Mystery or Preview Mode**: Hide door rewards behind a festive mystery overlay until opened (`HideRewardsBeforeOpen = 1`), or let players browse possible reward sets in 3D beforehand.
- **Completion Bonus**: Optional bonus reward granted automatically once a player opens all 24 doors.
- **In-Game Admin Panel**: Manage all global config settings live, inspect any player's opened doors, reset single days or entire player progress, and reload configs without restarting the server.
- **CSV & Discord Webhook Logging**: Separate server-only `Logger.json` for door openings and admin actions.

## Support

If you need any support, please open a ticket here: https://discord.gg/kGjN6gJy3m

## Dependencies

- **TBLib** (`TBLibClient`)
- **TBIcons** (`TBIconsClient`)
- **Community Framework** (`JM_CF_Scripts`)

## How to install

See also [here](../The%20Mod%20Base/README.md)

- Take the Server PBO (`TBAdventCalendarServer`) and add it to your server-side pack.
- Take the Client PBO (`TBAdventCalendarClient`), `TBLibClient`, and `TBIconsClient` and add them to your client pack. Publish this pack on Steam.
- Start your server once. Default configuration files will be generated automatically under `YourDayZServerProfileFolder\TBMods\Config\TBAdventCalendar\`.
- Shut down the server (or edit live via the Admin Panel).
- Configure your rewards, event dates, and Discord webhooks.
- Start your server :-)

## Controls & Keybindings

- Default key to open the Advent Calendar: **`J`** (`UAInputOpenTBAdventCalendar`, customizable in DayZ Controls under **TB Mods**).

## Admin Permissions

Admin access is managed via the global TBLib [AdminConfig.json](../GlobalConfigs/AdminConfig.md). Set `"adventCalendarAdmin": 1` for each administrator (or toggle it in the TBLib Administration Menu).

## Documentation

- [AdminMenu.md](./AdminMenu.md)
- [AdventCalendarConfig.md](./Configs/AdventCalendarConfig.md)
- [Logger.md](./Configs/Logger.md)
