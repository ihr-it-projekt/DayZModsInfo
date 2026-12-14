# TBHotel

![TBHotel](./Images/TBHotelLogo.png)

A complete **3-story Chernarus hotel & room-rental mod** for DayZ Standalone (`Land_TB_Hotel`). Players can rent individual hotel rooms directly at the door, store gear in virtual room wardrobes, share access via Guest Passes, and control every light in their room from an interactive wall console — while server administrators place, adjust, and configure every hotel completely in-game.

## Features

- **Custom 3-Story Walkable Hotel Building (`Land_TB_Hotel`)**: Soviet-style Chernarus hotel with a deep **3 m slope foundation** (extended front/rear/generator exterior stairs and widened front terrace supporting the portico bench & bin) featuring a grand lobby with L-shaped reception counter, key rack, interactive brass service bell, ticking wall clock, fully set café/dining lounge (`12` ceramic plates, coffee mugs & brushed-silver cutlery settings matching the `3` chairs at each of the `4` tables), active kitchen (with smooth brushed silver-steel cooking pots, live rising steam, interactive fridge & stoves, frying pan, prep table & stocked 4-tier pantry rack), stocked storage room (with 4 supply racks & a static wooden 5-weapon wall gun rack), equipped utility/maintenance room behind reception, manager's office with a **custom intact retro desktop PC** (`monitor, tower, keyboard, mouse & mousepad`) & potted plants, two upper guest floors (`15` dynamically furnishable rentable rooms across `4` categories + communal washroom `207` with toilet stalls, washing machine & lockers), `3D` brass room plaques (`101–208`), enamel shower sign mounted directly below room plaque `207`, Soviet `"ПК"` corridor fire-hose cabinets, woven carpets, over `470` vanilla DayZ interior/rooftop/utility props (including portico bench & bin, rooftop viewing table, illuminated `"ОТКРЫТО 24ч"` sign, active rear backup generator with Wellblech canopy, exhaust smoke & quiet ambient hum), and a walkable roof with hollow chimneys, illuminated **"ОТЕЛЬ"** sign (with optional neon flicker), and pulsing red antenna beacon.
- **Room Construction & Building Infrastructure Upgrades**: Rooms progress dynamically from `Stage 0 (Bare Shell)` through `Stage 4 (Luxury Suite)`, spawning `150` room carpets (`tb_hotel_room_carpet.p3d`) and furniture pieces in real time while pulling materials recursively from the full player inventory (hands, clothing, backpack & nested cargo — plus Material Storage for managers) and unlocking extra wardrobe slots, extra Guest Pass slots, the room **dimmer at Stage 2+**, and **Door Auto-Close, DND status & Welcome Chocolate at Stage 3+** (configured via [RoomUpgradesConfig.json](./Configs/RoomUpgradesConfig.md)). In addition, managers can build `5` exterior/lobby building upgrades inside **Tab 2 → Hotel Infrastructure Upgrades** (featuring live readiness highlighting & an automatically disabled `Build` button when prerequisites, materials, or money are missing: `"ОТЕЛЬ"` rooftop sign, sign floodlights + `"ОТКРЫТО 24ч"` plaque, rooftop TV antenna + beacon enabling Suite CRT TVs, lobby ceiling PA speakers enabling lobby music, and rooftop lounge seating — while the rear backup generator always stays active; configured via [BuildingUpgradesConfig.json](./Configs/BuildingUpgradesConfig.md)). Admins can also customize upgrade costs & material lists live in the **`Edit` modal (`TBHotelBuildingUpgradeEditModal`)** and configure **Material Storage Slots (`materialStorageSlots`)**. Managers pre-store upgrade materials inside the **Hotel Material Storage** (Manager Office cabinets & Utility Room lockers, strictly whitelisted to upgrade materials, showing a live missing-materials checklist, and supporting **Direct Build** directly from the storage menu).
- **Active Hotel Kitchen (Fridge, Stove Cooking & Warm Buffet)**: Managers store provisions inside the virtual **Kitchen Fridge directly on the kitchen fridges** (`kit_fridge1/2`, accepting all food/drinks configured in the Admin meal catalog **as well as** every ingredient & output from enabled `KitchenRecipesConfig.json` recipes — including raw meats, fish fillets, mushrooms, vegetables, fruits & canned foods), quick-stock prepared items, or cook recipes at the **kitchen stoves** (`kit_stove1/2`) via Hold-F (`TBHotelKitchenMenu`) to populate the warm buffet (`TBHotelBuffetPortion` preserving `FoodStage` & temperature) served first when guests claim daily meals (`kitchenFallbackEnabled` and `fridgeSlots` configurable in [KitchenConfig.json](./Configs/KitchenConfig.md)). Inside `TBHotelKitchenMenu`, managers see a grouped **Ready Meals in Warm Buffet** list with 3D previews, stock counts, **Take**, and **Remove** buttons, while Admin Tab 9 shows a live **Warm Buffet stock badge**.
- **Interactive Suites, Working Bathroom Faucets, Welcome Chocolate, DND Status & Dynamic Weather Ambience**: Turn custom intact retro Soviet CRT TVs on or off inside Suites `105`, `108`, `205`, and `208` (displaying **36 alternating post-apocalyptic TV news broadcast images**, dynamic frame-tinted room lighting & **6 rotating language-neutral Simlish news broadcasts with a light retro Discofox groove**, strictly isolated inside the active suite), use working bathroom faucets in rented Deluxe Bath rooms (`101`, `104`, `201`, `204`) to **fill bottles/canteens**, **wash bloody hands**, and **drink clean water**, spawn a complimentary **Welcome Chocolate** (`ZagorkyChocolate`) flat on the bed pillow upon check-in (admin-toggleable per hotel via `welcomeChocolateOnBooking`, exempt from floor-item cleanup), toggle a **Do Not Disturb (`DND`)** room badge in the Room Menu (displayed on door prompts and floor plans), and enjoy live weather audio (rain pattering on the rear Wellblech generator roof, muffled window rain indoors, and rooftop wind gusts).
- **In-Game Kit Placement, 3D Drag & Drop & Exterior Setup Camera (`TBHotelKit`)**: Place hotels anywhere with mouse-wheel rotation and an immediate `Hotel Setup` menu featuring a live exterior preview camera to set a unique location name, adjust elevation (`-1 m` to `+1 m`), fine-tune yaw rotation (`-15°` to `+15°`), and drag the hotel directly in 3D space (riding along any players inside cleanly).
- **Room Rental, Meal Plans & Multi-Currency Economy**: Players book rooms directly at the room door with optional **Half-Board or Full-Board meal plans**, extend active leases by configurable time blocks, and pay in each room's configured currency (supporting both cash and TBLib banking integrations). Tenants and registered roommates pick up daily fresh meals directly at the **kitchen pass-through (`kitchen_meal_pickup`)**. All tenant, roommate, and manager identities are bound strictly by **Steam64-ID**.
- **Interactive 2D Lobby Room Overview**: Players can inspect room availability (`Available`, `Rented`, `Lootable`, `Disabled`), categories, prices, wardrobe slots, and remaining lease times on a 2D floor plan at the lobby cash register or key rack.
- **Virtual Room Wardrobe & Abandoned-Room Events**: Store items inside the main wardrobe of your rented room with Admin-defined slot limits, search filter, and capacity bar. When a lease expires, the room door unlocks automatically according to your chosen policy (*Lootable Until Rented*, *Clear After Grace Hours*, or *Clear On Expire*) — optionally with a server-wide broadcast when items remain inside.
- **Room Security & Anti-Exploit Systems**: Unbreakable/unpickable room doors (with `InediaInfectedAI` door compatibility), panic-lock exit from the inside so visitors cannot get trapped, optional Guest Passes for roommates, optional per-tenant auto-close doors, container placement blocking (anti-stash), and optional floor-item cleanup warnings.
- **Dynamic Lighting & Individual Lamp Consoles**: Every rented room includes a wall light switch opening an inside-only lighting console to control each ceiling, wall, or bathroom lamp (`Off` / `Dim Nightlight` / `Full`), while lobby/corridor/rooftop lights switch automatically between day and night (configurable).
- **Optional In-Game Reception NPC with Multilingual Voice & Set NPC Mode**: Place a customizable NPC per hotel (behind the reception counter or anywhere inside/around the building) with live 3D character preview, full 13-slot outfit editor (occupied slots are hidden from *Add Clothes* until removed), "Copy My Clothes" & one-click "Default Outfit" reset, effortless **Set NPC Mode** (clicking **Set NPC Mode** closes the menu and enables the player F-actions **`Place NPC Here`** / **`Cancel NPC Placement`** so you can simply walk to any spot and face the desired direction), direct Room Overview interaction, and **multilingual NPC voice speech** (`10` individual voice lines — `5` room-entry greetings + `5` NPC interaction responses — in all `13` DayZ languages, individually toggleable per hotel in the Admin Sound tab with *Auto/Male/Female* voice gender and live per-line preview).
- **Lobby Music & Ceiling PA Speakers**: Toggle background lobby music per hotel with `4` seamless original loops (*Velvet Lounge Jazz*, *Evening Piano Reverie*, *Chernarus Retro Bossa*, *Midnight Hearth Ambient*) or the **Rotating Playlist** mode, adjustable volume (`0–100%`), and live track preview. Played from `4` physical ceiling speakers in the ground-floor lobby with strict acoustic isolation so music is never heard in upstairs guest rooms.
- **Hotel Managers, Active Maintenance Defects, Multi-Currency Budget & Taxes**: Server admins can appoint multiple **Hotel Managers per hotel (Steam64-ID)**, lock the **Manager Office door (`Doors8`)**, configure hotel **tax rates**, daily base/cleaning/vacancy fees, and enable `12` **Active Maintenance** fault events with real in-world building defects (`m_ActiveDefectMask`: generator stutter, plumbing shutoff, steaming 1st-floor east corridor radiator `f1_corr_rad_e`, electrical/neon flicker, front door lock, hygiene clutter, laundry `+50%` surcharge), live **3D-to-2D Spot Locate HUD**, on-site **Inspect Maintenance** prompt (`TBHotelActionInspectMaintenance`), default mandatory consumables (`requireConsumable`), and continuous tool **Self-Repair** with authentic category-specific DayZ repair foley audio (`7` `TBH_Repair_*_SoundSet` categories) + in-game **`Items` Repair Config Modal (`TBHotelMaintEditModal`)** ([MaintenanceConfig.json](./Configs/MaintenanceConfig.md)) alongside `3` bonus & unlimited custom invoice events. When managers are assigned, bookings flow into a multi-currency **Hotel Budget** with a 50-entry ledger and KPI dashboard.
- **Full In-Game Admin & Manager Terminal + Admin Manager-Mode**: 10-tab management interface opened exclusively at the **Manager Office PC (`manager_pc`)** — alongside direct **TBLib Admin Menu** access and a **one-click Manager-Mode preview switch** (`TBHotelManagerModeHud`) for admins — with resolution-safe dark-gold layouts (no bottom clipping across screen resolutions, expanded Budget invoice/ledger scroll lists), role-based tab visibility, 2D floor plan + room stage controls (`- Stage` / `+ Stage`), per-room editor + bulk actions, per-building settings, **Hotel Infrastructure Upgrades** (`Edit` materials modal & `Material Storage Slots`) + admin-only hotel dismantle/delete, global defaults + blocked-container list, **3 separated CSV & Discord logging channels (`PlayerLogs`, `AdminLogs`, `ManagerLogs` with 24 toggles)** and live webhook tests, Reception NPC (**Set NPC Mode**) & sound/voice managers, Lobby Music controller, **Budget & Invoices**, **Meals & Catering Composer** (live Warm Buffet stock badge & `Kitchen Fridge Slots`), and **Managers & Random Events** (incl. the `Items` maintenance repair modal).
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
- Start your server once. Domain-split default configurations (`YourDayZServerProfileFolder\TBMods\Config\TBHotel\GeneralConfig.json`, `LoggingConfig.json`, `ManagerConfig.json`, `MealsConfig.json`, `EventsConfig.json`, `MaintenanceConfig.json`, `KitchenRecipesConfig.json`, `RoomUpgradesConfig.json`, `BuildingUpgradesConfig.json`) and folders are created automatically.
- Grant admin permission (`"hotelAdmin": 1`) in [AdminConfig.json](../GlobalConfigs/AdminConfig.md).
- Spawn a `TBHotelKit` in-game to place a hotel, name its unique location, adjust height/rotation, and configure rooms/managers directly at the **Manager Office PC (`manager_pc`)**.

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
- [GeneralConfig.md](./Configs/GeneralConfig.md)
- [LoggingConfig.md](./Configs/LoggingConfig.md)
- [ManagerConfig.md](./Configs/ManagerConfig.md)
- [MealsConfig.md](./Configs/MealsConfig.md)
- [EventsConfig.md](./Configs/EventsConfig.md)
- [MaintenanceConfig.md](./Configs/MaintenanceConfig.md)
- [KitchenConfig.md](./Configs/KitchenConfig.md)
- [RoomUpgradesConfig.md](./Configs/RoomUpgradesConfig.md)
- [BuildingUpgradesConfig.md](./Configs/BuildingUpgradesConfig.md)
- [HotelConfig.md](./Configs/HotelConfig.md)
- [Global AdminConfig.json](../GlobalConfigs/AdminConfig.md)
- [Global CurrencyConfig.json](../GlobalConfigs/CurrencyConfig.md)
