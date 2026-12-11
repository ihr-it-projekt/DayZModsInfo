# Hotel Config (`Hotels/<LocationName>.json`)

::: tip
Each placed hotel has its own configuration file named after the unique **Location Name** (`posKey`) chosen during setup:
- **Config**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>.json`
- **Runtime Leases & Door/Light State**: `YourDayZServerProfileFolder\TBMods\Data\TBHotel\Hotels\<LocationName>.json`
- **Virtual Wardrobe Storage**: `YourDayZServerProfileFolder\TBMods\Data\TBHotel\Storage\...`
:::

When a hotel is created for the first time, rooms inherit your `GlobalConfig.json` defaults scaled by room category:
- **Standard** (`106`, `107`, `206`): `1.00x` price / `1.00x` slots
- **Balcony** (`102`, `103`, `202`, `203`): `1.25x` price / `1.20x` slots
- **Suite with CRT TV** (`105`, `108`, `205`, `208`): `1.50x` price / `1.40x` slots
- **Deluxe Bath** (`101`, `104`, `201`, `204`): `1.75x` price / `1.60x` slots

## Example Building Config

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "posKey": "Cherno Central Hotel", // Unique hotel location key & filename (set during placement)
    "hotelName": "#TBH_DefaultHotelName", // Display name or DayZ stringtable key shown in UI
    "position": [6540.5, 8.2, 2450.1], // World position [X, Y, Z]
    "orientation": [0.0, 0.0, 0.0], // World orientation [Yaw, Pitch, Roll]
    "spawnedByKit": 1, // 1 = Placed via TBHotelKit (auto-managed & persisted on server restart)
    "placementBaseY": 8.2, // Ground reference elevation saved on initial placement
    "placementBaseSet": 1, // Internal flag tracking whether placementBaseY was recorded
    "maxRoomsPerPlayer": 1, // Max rooms one player can rent in this hotel (-1 = unlimited)
    "maxRoommates": 0, // Max Guest Pass roommates allowed per room (0 = tenant only)
    "expiryStoragePolicy": 0, // 0 = Lootable until rented, 1 = Clear after grace hours, 2 = Clear on expire
    "expiryGraceHours": 24, // Grace hours if expiryStoragePolicy is 1
    "broadcastExpiredRoomWithItems": 1, // 1 = Server-wide announcement when expired room still contains items
    "checkoutRefundPercent": 0, // 0..100% refund of remaining full periods on early check-out
    "autoCloseEnabled": 0, // 1 = Enables automatic door closing in rooms (tenants can toggle per room)
    "autoCloseSeconds": 20, // Seconds until doors auto-close
    "blockContainerPlacementInRooms": 1, // 1 = Block placing tents/crates/kits from GlobalConfig blocklist
    "publicLightsMode": 0, // 0 = Automatic dusk/night, 1 = Always on, 2 = Always off
    "expiryReminderHours": 12, // Login warning threshold in hours (0 = disabled)
    "showTenantNameToOthers": 0, // 0 = Hide tenant name from non-admin players, 1 = Show tenant name
    "lobbyMusicEnabled": 0, // 0 = disabled, 1 = Play seamless music loop from the 4 lobby ceiling speakers
    "lobbyMusicTrack": "lobby_velvet_jazz", // Track ID: lobby_velvet_jazz, lobby_evening_piano, lobby_retro_bossa, lobby_midnight_ambient, or lobby_playlist
    "lobbyMusicVolume": 50, // 0..100 ceiling speaker playback volume (%)
    "rooftopSignFlicker": 1, // 1 = Subtle vintage neon flicker on rooftop "ОТЕЛЬ" sign, 0 = steady lighting
    "welcomeChocolateOnBooking": 1, // 1 = Spawn a complimentary ZagorkyChocolate on the bed pillow when a room is booked (exempt from floor cleanup)
    "npcConfig": {
        "enabled": 0, // 0 = disabled, 1 = spawn client-local reception NPC at this hotel
        "voiceEnabled": 1, // 1 = NPC speaks in client's DayZ language on room entry & interaction (0 = muted)
        "voiceGender": "auto", // "auto" = match NPC character gender, "m" = force male voice, "f" = force female voice
        "enabledSoundsCustomized": 1, // 1 = uses the custom enabledSounds list below (0 = defaults to all 10 lines)
        "enabledSounds": [ // Individual voice lines allowed to play for this hotel
            "entry_welcome",
            "entry_shelter",
            "entry_vacancies",
            "entry_checkin",
            "entry_quiet_night",
            "interact_board",
            "interact_wardrobe",
            "interact_lease",
            "interact_comfort",
            "interact_service"
        ],
        "charType": "SurvivorM_Mirek", // DayZ character class name (empty uses first available character)
        "localPos": [3.45, 0.45, -1.25], // Hotel-local offset [X, Y, Z] (default stands behind reception counter)
        "localYaw": 180.0, // Hotel-local facing yaw in degrees
        "attachmentsCustomized": 0, // 0 = applies default receptionist suit when attachments are empty, 1 = uses custom slot list below
        "attachments": { // Slot-to-classname mapping (Headgear, Mask, Eyewear, Body, Vest, Gloves, Armband, Hips, Legs, Feet, Back, Shoulder, Melee)
            "Eyewear": "ThinFramesGlasses",
            "Body": "ManSuit_Black",
            "Legs": "SlacksPants_Black",
            "Feet": "DressShoes_Black"
        }
    },
    "rooms": [
        {
            "roomNumber": 101, // Fixed room ID (101-108, 201-206, 208)
            "enabled": 1, // 1 = Rentable, 0 = Disabled
            "displayName": "", // Optional custom room title (empty uses localized default "Room 101")
            "price": 875, // Price per booking period
            "currencyType": "default", // Currency ID from Global CurrencyConfig.json
            "maxStorageSlots": 80, // Virtual wardrobe slot limit
            "rentDurationHours": 24, // Hours per booking period
            "maxBookingUnits": 14, // Max periods selectable per rent/extend transaction
            "maxTotalHours": 336, // Max cumulative lease hours (-1 = unlimited)
            "cleanupFloorItems": 1, // 1 = Warn and remove items placed/dropped on the room floor
            "floorItemCleanupMinutes": 10 // Minutes before uncollected floor items are deleted
        }
    ]
}
```

::: info Live Editing & Hot Reload
All settings in `Hotels\<LocationName>.json` can be edited directly in-game via the Lobby Cash Register (**Tab 1** for rooms, **Tab 2** for hotel settings, **Tab 5** for the Reception NPC, **Tab 6** for NPC Voices & Sounds, **Tab 7** for Lobby Music), or edited on disk and reloaded live using **Reload Config from Disk**.
:::
