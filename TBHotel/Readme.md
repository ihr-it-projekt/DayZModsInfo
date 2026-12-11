# TBHotel

![TBHotel](./Images/TBHotelLogo.png)

A complete **3-story Chernarus hotel & room-rental mod** for DayZ Standalone (`Land_TB_Hotel`). Players can rent individual hotel rooms directly at the door, store gear in virtual room wardrobes, share access via Guest Passes, and control every light in their room from an interactive wall console — while server administrators place, adjust, and configure every hotel completely in-game.

## Features

- **Custom 3-Story Walkable Hotel Building (`Land_TB_Hotel`)**: Soviet-style Chernarus hotel featuring a grand lobby with L-shaped reception counter, key rack, interactive brass service bell, ticking wall clock, fully set café/dining lounge (`12` ceramic plates, coffee mugs & brushed-silver cutlery settings matching the `3` chairs at each of the `4` tables), active kitchen (with smooth brushed silver-steel cooking pots, live rising steam, frying pan, prep table & stocked 4-tier pantry rack), stocked storage room (with 4 supply racks & a static wooden 5-weapon wall gun rack), equipped utility/maintenance room behind reception, manager's office with potted plants, two upper guest floors (`15` rentable rooms across `4` categories + communal washroom `207` with toilet stalls, washing machine & lockers), `3D` brass room plaques (`101–208`), enamel shower sign mounted directly below room plaque `207`, Soviet `"ПК"` corridor fire-hose cabinets, woven carpets, over `470` vanilla DayZ interior/rooftop/utility props (including portico bench & bin, rooftop viewing table, illuminated `"ОТКРЫТО 24ч"` sign, active rear backup generator with Wellblech canopy, exhaust smoke & quiet ambient hum), and a walkable roof with hollow chimneys, illuminated **"ОТЕЛЬ"** sign (with optional neon flicker), and pulsing red antenna beacon.
- **Interactive Suites, Working Bathroom Faucets, Welcome Chocolate, DND Status & Dynamic Weather Ambience**: Turn custom intact retro Soviet CRT TVs on or off inside Suites `105`, `108`, `205`, and `208` (with toggleable glowing screen, cool room glow & muffled broadcast audio), use working bathroom faucets in rented Deluxe Bath rooms (`101`, `104`, `201`, `204`) to **fill bottles/canteens**, **wash bloody hands**, and **drink clean water**, spawn a complimentary **Welcome Chocolate** (`ZagorkyChocolate`) flat on the bed pillow upon check-in (admin-toggleable per hotel via `welcomeChocolateOnBooking`, exempt from floor-item cleanup), toggle a **Do Not Disturb (`DND`)** room badge in the Room Menu (displayed on door prompts and floor plans), and enjoy live weather audio (rain pattering on the rear Wellblech generator roof, muffled window rain indoors, and rooftop wind gusts).
- **In-Game Kit Placement & Exterior Setup Camera (`TBHotelKit`)**: Place hotels anywhere with mouse-wheel rotation and an immediate `Hotel Setup` menu featuring a live exterior preview camera to set a unique location name, adjust elevation (`-1 m` to `+1 m`), and fine-tune yaw rotation (`-15°` to `+15°`).
- **Room Rental & Multi-Currency Economy**: Players book rooms directly at the room door, extend active leases by configurable time blocks, and pay in each room's configured currency (supporting both cash and TBLib banking integrations).
- **Interactive 2D Lobby Room Overview**: Players can inspect room availability (`Available`, `Rented`, `Lootable`, `Disabled`), categories, prices, wardrobe slots, and remaining lease times on a 2D floor plan at the lobby cash register or key rack.
- **Virtual Room Wardrobe & Abandoned-Room Events**: Store items inside the main wardrobe of your rented room with Admin-defined slot limits, search filter, and capacity bar. When a lease expires, the room door unlocks automatically according to your chosen policy (*Lootable Until Rented*, *Clear After Grace Hours*, or *Clear On Expire*) — optionally with a server-wide broadcast when items remain inside.
- **Room Security & Anti-Exploit Systems**: Unbreakable/unpickable room doors (with `InediaInfectedAI` door compatibility), panic-lock exit from the inside so visitors cannot get trapped, optional Guest Passes for roommates, optional per-tenant auto-close doors, container placement blocking (anti-stash), and optional floor-item cleanup warnings.
- **Dynamic Lighting & Individual Lamp Consoles**: Every rented room includes a wall light switch opening an inside-only lighting console to control each ceiling, wall, or bathroom lamp (`Off` / `Dim Nightlight` / `Full`), while lobby/corridor/rooftop lights switch automatically between day and night (configurable).
- **Optional In-Game Reception NPC with Multilingual Voice**: Place a customizable NPC per hotel (behind the reception counter or anywhere inside/around the building) with live 3D character preview, full 13-slot outfit editor, "Copy My Clothes" & one-click "Default Outfit" reset, direct Room Overview / Admin interaction, and **multilingual NPC voice speech** (`10` individual voice lines — `5` room-entry greetings + `5` NPC interaction responses — in all `13` DayZ languages, individually toggleable per hotel in the Admin Sound tab with *Auto/Male/Female* voice gender and live per-line preview).
- **Lobby Music & Ceiling PA Speakers**: Toggle background lobby music per hotel with `4` seamless original loops (*Velvet Lounge Jazz*, *Evening Piano Reverie*, *Chernarus Retro Bossa*, *Midnight Hearth Ambient*) or the **Rotating Playlist** mode, adjustable volume (`0–100%`), and live track preview. Played from `4` physical ceiling speakers in the ground-floor lobby with strict acoustic isolation so music is never heard in upstairs guest rooms.
- **Full In-Game Admin Menu**: 7-tab admin interface at the lobby cash register (or Reception NPC) with a 2D floor plan, per-room editor + bulk actions + live support, per-building settings + hotel dismantle/delete, global defaults + scrollable blocked-container list, separated Player/Admin logging with live Discord webhook test buttons, Reception NPC configurator, NPC Voices & Sounds manager, and a Lobby Music controller.
- **Localized in 14 Languages**: Includes complete client stringtable translations (English, German, Russian, French, Spanish, Italian, Polish, Czech, Hungarian, Portuguese, Chinese, Japanese, etc.).

## Support

If you need any support, please open a ticket here: https://discord.gg/kGjN6gJy3m

## Dependencies

- **TBLib** (`TBLibClient`)
- **TBIcons** (`TBIconsClient`)
- **Community Framework** (`JM_CF_Scripts`)

## How to install

See also [here](../The%20Mod%20Base/README.md)

- Take the Server PBO (`TBHotelServer`) and add it to your own server-side pack.
- Take the Client PBO (`TBHotelClient`), `TBLibClient`, and `TBIconsClient` and add them to your own client pack. Publish this pack on Steam (alongside `Community Framework`).
- Configure `storeHouseStateDisabled = 0;` in your `serverDZ.cfg` so doors and building states persist reliably:
  ```
  storeHouseStateDisabled = 0;
  ```
- Start your server once. Default configuration (`YourDayZServerProfileFolder\TBMods\Config\TBHotel\GlobalConfig.json`) and folders are created automatically.
- Grant admin permission (`"hotelAdmin": 1`) in [AdminConfig.json](../GlobalConfigs/AdminConfig.md).
- Spawn a `TBHotelKit` in-game to place a hotel, name its unique location, adjust height/rotation, and configure rooms directly at the lobby cash register.

## Admin Permissions

Admin access is managed via the global TBLib [AdminConfig.json](../GlobalConfigs/AdminConfig.md). Set `"hotelAdmin": 1` for each administrator (or toggle it in the TBLib Administration Menu).

## Room Overview (`Land_TB_Hotel`)

| Room | Floor | Category | Wardrobe Lamps | Balcony | En-Suite Bath | CRT TV | Default Price / Slots Multiplier |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `101` | 1st | Deluxe Bath | `3` | Yes | Yes | No | `1.75x` price / `1.6x` slots |
| `102` | 1st | Balcony | `2` | Yes | No | No | `1.25x` price / `1.2x` slots |
| `103` | 1st | Balcony | `2` | Yes | No | No | `1.25x` price / `1.2x` slots |
| `104` | 1st | Deluxe Bath | `3` | Yes | Yes | No | `1.75x` price / `1.6x` slots |
| `105` | 1st | Suite | `2` | No | No | Yes | `1.50x` price / `1.4x` slots |
| `106` | 1st | Standard | `2` | No | No | No | `1.00x` price / `1.0x` slots |
| `107` | 1st | Standard | `2` | No | No | No | `1.00x` price / `1.0x` slots |
| `108` | 1st | Suite | `2` | No | No | Yes | `1.50x` price / `1.4x` slots |
| `201` | 2nd | Deluxe Bath | `3` | Yes | Yes | No | `1.75x` price / `1.6x` slots |
| `202` | 2nd | Balcony | `2` | Yes | No | No | `1.25x` price / `1.2x` slots |
| `203` | 2nd | Balcony | `2` | Yes | No | No | `1.25x` price / `1.2x` slots |
| `204` | 2nd | Deluxe Bath | `3` | Yes | Yes | No | `1.75x` price / `1.6x` slots |
| `205` | 2nd | Suite | `2` | No | No | Yes | `1.50x` price / `1.4x` slots |
| `206` | 2nd | Standard | `2` | No | No | No | `1.00x` price / `1.0x` slots |
| `208` | 2nd | Suite | `2` | No | No | Yes | `1.50x` price / `1.4x` slots |

::: info Communal Washroom (`207`)
Room `207` on the 2nd floor is a public communal washroom (non-rentable) equipped with toilet stalls, sinks, bathtub, washing machine, and lockers for all hotel guests.
:::

## Documentation

- [AdminMenu.md](./AdminMenu.md)
- [Types.md](./Types.md)
- [GlobalConfig.md](./Configs/GlobalConfig.md)
- [HotelConfig.md](./Configs/HotelConfig.md)
- [Logger.md](./Configs/Logger.md)
- [Global AdminConfig.json](../GlobalConfigs/AdminConfig.md)
- [Global CurrencyConfig.json](../GlobalConfigs/CurrencyConfig.md)
