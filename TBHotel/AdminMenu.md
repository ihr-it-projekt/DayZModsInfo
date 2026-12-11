# Admin Menu & Hotel Setup

Administrators with `"hotelAdmin": 1` in [AdminConfig.json](../GlobalConfigs/AdminConfig.md) can place new hotel buildings via `TBHotelKit`, fine-tune building transforms with an exterior preview camera, and manage every hotel completely in-game.

## Hotel Placement & Setup Camera (`TBHotelKit`)

1. Hold a `TBHotelKit` in your hands, position the placement hologram, and rotate it using the **mouse wheel**.
2. Once deployed, the **Hotel Setup** menu opens automatically and moves the camera outside facing the hotel:
   - **Unique Location Name**: Sets the building's unique key (`posKey`, `3–32` characters, letters/digits/`_`/`-`/spaces allowed). This name determines the file name under `TBMods\Config\TBHotel\Hotels\<LocationName>.json`.
   - **Height**: Adjusts vertical elevation in steps of `-1 m`, `-0.1 m`, `-0.01 m`, `+0.01 m`, `+0.1 m`, `+1 m` (clamped by `maxPlacementHeightOffset` in `GlobalConfig.json`).
   - **Rotation**: Fine-tunes building yaw in `-15°`, `-1°`, `+1°`, `+15°` steps.
   - **Camera View**: Cycles exterior viewing angles around the hotel so you can check slopes and foundation fit from every side.
   - **Done**: Saves the unique location name, position, and orientation on the server and returns control cleanly to your character.

::: tip Re-Adjusting Anytime
You can reopen the **Hotel Setup** exterior camera at any time from **Tab 2 (Hotel Settings)** via **Adjust position / height** or rename/fine-tune the building live.
:::

## Accessing the Admin Menu

Interact with the **Lobby Cash Register** on the reception counter inside `Land_TB_Hotel`:
- Administrators with `"hotelAdmin": 1` see **Open Hotel Admin** (as well as **Open Room Overview**).
- Regular players only see **Open Room Overview**, which opens the read-only 2D lobby occupancy board. The wooden key rack on the lobby wall also opens the **Room Overview**.

---

## Tab 1 – Rooms & Floor Plan

The **Rooms** tab shows an interactive **2D Building Floor Plan** with a **1st Floor / 2nd Floor** toggle and live occupancy counter:

- **Status Colors**:
  - **Green (`Available`)**: Vacant and ready to rent.
  - **Red (`Rented`)**: Currently leased. Remaining duration is shown (and tenant name if enabled or viewed by admin).
  - **Amber (`Lootable`)**: Lease expired with items remaining in the wardrobe.
  - **Slate (`Disabled`)**: Disabled for rental by an admin (`Room 207` is marked as the public communal washroom).
- **Single Room Editor**: Click any of the 15 rentable rooms on the floor plan to edit:
  - `Room Enabled (Rentable)` toggle
  - `Custom Display Name (Optional)`
  - `Price Per Period` & `Currency` (`<` / `>` selector from [CurrencyConfig.json](../GlobalConfigs/CurrencyConfig.md))
  - `Wardrobe Slots`
  - `Base Duration (Hours)`, `Max Periods Per Booking`, `Max Total Hours (-1 = Unlimited)`
  - `Floor Item Cleanup` toggle & `Cleanup Delay (Minutes)` (warns players when items are placed/dropped on the room floor and deletes uncollected items after the configured delay)
- **Save & Bulk Apply**:
  - **Save Room Settings**: Saves only the selected room.
  - **Apply to Floor**: Copies the current room's pricing, currency, slots, durations, and floor-cleanup settings to all rentable rooms on the active floor.
  - **Apply to All Rooms**: Copies those settings to all `15` rentable rooms in the hotel.
- **Live Room Support**:
  - Status badges loaded when opening the menu/room: `Door` state (`Open` / `Closed`), `Lights` state (`On` / `Off`), and live `Wardrobe` usage (`Used / Max Slots`).
  - **Open / Close Door** & **Lights On / Off**
  - **Evict Tenant & Open Door**: Terminates the current lease immediately, clears tenant/roommates, and unlocks the door (with confirmation modal).
  - **Clear All Items** & **Clear Weapons**: Removes all stored items or only weapons from the room's virtual wardrobe (with confirmation modal).

---

## Tab 2 – Hotel Building Settings

Configure rules specific to the active hotel building (`TBMods\Config\TBHotel\Hotels\<LocationName>.json`):

- **Hotel Name**: Display name or stringtable key (`#TBH_DefaultHotelName` or custom text).
- **Max Rooms / Player** (`-1 = Unlimited`) & **Max Roommates** (`0 = Tenant Only`, `>0` enables Guest Passes).
- **Check-Out Refund (%)**: Percentage of remaining full periods refunded on early check-out (`0–100%`).
- **Expiry Reminder (Hours Before)**: Triggers a login notification when a tenant's lease expires within this window.
- **Expired Wardrobe Policy** (click to cycle):
  - `Lootable until next tenant rents` (`0`)
  - `Lootable during grace period` (`1`, uses `Grace Period (Hours)`)
  - `Clear immediately on expire` (`2`)
- **Lobby & Corridor Lights** (click to cycle): `Automatic (Dusk / Night only)`, `Always On`, or `Always Off`.
- **Toggles**:
  - `Expired-Loot Server Broadcast`: Announces server-wide when an expired room opens with items inside.
  - `Door Auto-Close System` + `Auto-Close Delay (Seconds)`.
  - `Anti-Stash (Block Crates/Tents in Rooms)`.
  - `Show Tenant Name to Others`: Controls whether non-admin players see who rented another player's room.
  - `Neon Sign Flicker`: Toggles subtle vintage neon flickering on the rooftop **"ОТЕЛЬ"** sign (`rooftopSignFlicker`).
  - `Welcome Chocolate on Booking`: Toggles spawning a complimentary `ZagorkyChocolate` flat on the bed pillow when a room is rented (`welcomeChocolateOnBooking`, automatically exempt from room floor-item cleanup).
- **Actions**: **Save Hotel Settings**, **Reload Config from Disk** (hot-reloads JSON changes without server restart), **Adjust position / height** (reopens setup camera), and the **Danger Zone — Delete / Dismantle Hotel** (removes building, config, leases, and wardrobes with optional kit return).

---

## Tab 3 – Global Server Defaults

Edit [GlobalConfig.md](./Configs/GlobalConfig.md) directly in-game without touching JSON files:

- All default values applied when placing or initializing new hotels (`defaultRoomPrice`, `defaultCurrencyType`, `defaultStorageSlots`, `defaultRentDurationHours`, `defaultMaxBookingUnits`, `defaultMaxTotalHours`, `defaultMaxRoomsPerPlayer`, `defaultMaxRoommates`, `defaultExpiryStoragePolicy`, `defaultExpiryGraceHours`, `defaultCheckoutRefundPercent`, `defaultExpiryReminderHours`, `defaultPublicLightsMode`, `defaultAutoCloseEnabled`, `defaultAutoCloseSeconds`, `defaultBroadcastExpiredRoomWithItems`, `defaultBlockContainerPlacementInRooms`, `defaultShowTenantNameToOthers`).
- Background worker settings (`cronIntervalSeconds`, `maxPlacementHeightOffset`).
- **Blocked Container Base Classes**: Scrollable list showing every blocked item/kit base class (`TentBase`, `Container_Base`, `SeaChest`, etc.) with one-click delete buttons and an input field + **Add** button to add custom mod containers live.

---

## Tab 4 – Logging & Discord

Manage separated **Player Logs** and **Admin Logs** directly in-game (saved into `GlobalConfig.json`):

- Toggle CSV logging and Discord webhook delivery independently for **Player Logs** (`10` event toggles) and **Admin Logs** (`7` event toggles).
- Paste your Discord Webhook URLs for each channel and click **Send Test** — the server sends a live test embed using Discord's `?wait=true` endpoint and displays an immediate in-game success or error notification.

---

## Tab 5 – Reception NPC

Spawn and customize an optional **Reception NPC** per hotel directly in-game (saved inside `Hotels/<LocationName>.json` and synced immediately to all connected players):

- **Enable / Disable**: Toggle the Reception NPC on or off for this hotel.
- **Multilingual Voice Lines & Live Test**:
  - Toggle `NPC Voice: ON / OFF` (`voiceEnabled`) per hotel and click the **Test** button next to it to preview a random voice line in the client's DayZ language matching the preview character's gender.
  - Plays `10` custom hotel voice lines (`5` spoken automatically when a player enters the NPC's room + `5` spoken when interacting directly with the NPC) across all `13` DayZ languages (`english`, `german`, `chinesesimp`, `chinese`, `russian`, `czech`, `polish`, `hungarian`, `italian`, `spanish`, `french`, `portuguese`, `japanese`) in both male and female voices.
- **Character & Live 3D Preview**: Cycle through all available DayZ character models with a rotatable live 3D `PlayerPreviewWidget`.
- **Clothing & Gear (13 Inventory Slots)**:
  - New hotels start the NPC in a formal default receptionist outfit (`ManSuit_Black`, `SlacksPants_Black`, `DressShoes_Black`, `ThinFramesGlasses`) until customized.
  - Browse any vanilla or modded clothing/weapon item per slot (`Headgear`, `Mask`, `Eyewear`, `Body`, `Vest`, `Gloves`, `Armband`, `Hips`, `Legs`, `Feet`, `Back`, `Shoulder`, `Melee`) with live search and 3D item previews.
  - Or click **Copy My Clothes** to transfer your admin character's current outfit onto the NPC in one click, **Default Outfit** to restore the standard receptionist suit, or **Clear** to remove all equipped slots.
- **Hotel-Local Position & Yaw**:
  - Fine-tune local coordinates (`X / Y / Z`) and facing angle (`Yaw °`) relative to the hotel building.
  - Click **My Position** to place the NPC cleanly at your character's current position and facing direction, or **Reception** to reset to the default counter spot.
- **Direct NPC Interaction**: When enabled, players can look directly at the Reception NPC to open the **Room Overview**, and administrators with `"hotelAdmin": 1` can open the **Hotel Admin Menu** directly from the NPC.

---

## Tab 6 – NPC Voices & Sounds

Manage all Reception NPC voice lines per hotel in the dedicated Sound Manager (saved inside `Hotels/<LocationName>.json`):

- **Master Voice Toggle (`NPC Voice: ON / OFF`)**: Quickly enable or mute all NPC speech for this hotel.
- **Voice Gender (`Auto (Character)` / `Male Voice` / `Female Voice`)**: Automatically match the NPC character's gender or override it explicitly.
- **Per-Line Sound Selection (`10` Voice Lines in Two Groups)**:
  - **On Room Entry (Lobby Greetings)** (`entry_welcome`, `entry_shelter`, `entry_vacancies`, `entry_checkin`, `entry_quiet_night`)
  - **On NPC Interaction** (`interact_board`, `interact_wardrobe`, `interact_lease`, `interact_comfort`, `interact_service`)
  - Click any line card to enable/disable it individually, or click **Toggle All** to enable/disable all `10` lines at once.
- **Multi-Language Preview Player**: Switch **Preview Language** across all `13` DayZ languages and click the cyan play icon on any sound card to listen to that exact voice line immediately.

---

## Tab 7 – Lobby Music & Ceiling Speakers

Configure background music played exclusively in the ground-floor lobby for each hotel (saved inside `Hotels/<LocationName>.json`):

- **Master Toggle (`Lobby Music: ON / OFF`)**: Enable or disable lobby music live without restarting the server.
- **Ceiling Speaker Volume (`0–100%`)**: Fine-tune playback volume via slider or quick `-10%`, `-5%`, `+5%`, `+10%` step buttons.
- **4 Original Seamless Music Loops**:
  - **Velvet Lounge Jazz** (`0:45`, 86 BPM): Warm electric piano chords, walking upright bass & soft jazz brushes.
  - **Evening Piano Reverie** (`0:48`, 80 BPM): Intimate felt grand piano arpeggios with soft warm strings.
  - **Chernarus Retro Bossa** (`0:42`, 92 BPM): Gentle Soviet hotel bossa nova with vibraphone & Rhodes.
  - **Midnight Hearth Ambient** (`0:51`, 75 BPM): Tranquil analog pads, deep warm drone & delicate celesta chimes.
  - **All 4 Tracks Rotating (Playlist)** (`3:06`): Automatically rotates smoothly through all 4 lobby compositions in sequence.
- **Live Track Preview**: Click the play button on any track to audition it directly inside the Admin Menu at your selected volume.
- **Acoustic Floor Isolation**: Audio emits from `4` physical PA speakers mounted to the lobby ceiling (`lobby_speaker_1..4`) and is strictly muted in all 1st and 2nd floor guest rooms above.


