# GeneralConfig.json

::: tip
File is located in `YourDayZServerProfileFolder\TBMods\Config\TBHotel\GeneralConfig.json`.
All settings below can also be edited live in-game under **Tab 3 (Global)** in the [Admin Menu](../AdminMenu.md).
Legacy `GlobalConfig.json` files are automatically split and migrated on server start.
:::

## Room Defaults & Anti-Stash Rules

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "defaultRoomPrice": 500, // Default base price per period for newly created rooms
    "defaultCurrencyType": "default", // Currency ID from Global CurrencyConfig.json
    "defaultStorageSlots": 50, // Default virtual wardrobe slot capacity for newly created rooms
    "defaultRentDurationHours": 24, // Default duration (in hours) of one booking period
    "defaultMaxBookingUnits": 14, // Maximum number of periods selectable in one booking
    "defaultMaxTotalHours": 336, // Maximum total remaining lease duration in hours (-1 = unlimited)
    "defaultMaxRoomsPerPlayer": 1, // Default room cap per player per hotel (-1 = unlimited)
    "defaultMaxRoommates": 0, // Default Guest Pass limit per room (0 = tenant only)
    "defaultExpiryStoragePolicy": 0, // 0 = Lootable until rented, 1 = Clear after grace hours, 2 = Clear on expire
    "defaultExpiryGraceHours": 24, // Grace window in hours when defaultExpiryStoragePolicy is 1
    "defaultBroadcastExpiredRoomWithItems": 1, // 1 = Broadcast server-wide when an expired room still has items
    "defaultCheckoutRefundPercent": 0, // 0..100% refund of full remaining periods on early check-out
    "defaultAutoCloseEnabled": 0, // 1 = Enable automatic room door closing by default
    "defaultAutoCloseSeconds": 20, // Seconds before room doors auto-close
    "defaultBlockContainerPlacementInRooms": 1, // 1 = Block placing tents/crates/kits inside hotel rooms
    "defaultPublicLightsMode": 0, // 0 = Automatic dusk/night, 1 = Always on, 2 = Always off
    "defaultExpiryReminderHours": 12, // Notify tenant on login if lease expires within X hours (0 = off)
    "defaultShowTenantNameToOthers": 0, // 0 = Keep tenant names private from non-admin players, 1 = Show names
    "cronIntervalSeconds": 45, // Interval (seconds, minimum 15) for lease expiry, auto-close, lights, and economy cron
    "maxPlacementHeightOffset": 15.0, // Maximum vertical +/- adjustment in meters allowed in the Setup Menu
    "blockedContainerBaseClasses": [ // Base item/deployable classes blocked inside rooms when Anti-Stash is active
        "TentBase",
        "Container_Base",
        "BaseBuildingBase",
        "FenceKit",
        "WatchtowerKit",
        "ShelterKit",
        "TerritoryFlagKit",
        "SeaChest",
        "WoodenCrate",
        "Barrel_ColorBase"
    ]
}
```

## Related Global Domain Configs

- [LoggingConfig.md](./LoggingConfig.md) – Player, Admin & Manager CSV + Discord Webhook logs
- [ManagerConfig.md](./ManagerConfig.md) – Default & per-hotel manager, tax & daily fee rules
- [MealsConfig.md](./MealsConfig.md) – Kitchen catering defaults & global ingredient catalog
- [EventsConfig.md](./EventsConfig.md) – Random event defaults & global event templates

## Enum Reference

### `defaultExpiryStoragePolicy`

| Value | Policy | Behavior |
| --- | --- | --- |
| `0` | **Lootable Until Rented** | Door unlocks on expiry; anyone can take remaining wardrobe items until a new tenant rents the room (wardrobe is cleared on new check-in). |
| `1` | **Clear After Grace Hours** | Door unlocks and remains lootable for `expiryGraceHours` hours, then remaining wardrobe items are deleted automatically. |
| `2` | **Clear On Expire** | Wardrobe items are cleared immediately when the lease expires. |

### `defaultPublicLightsMode`

| Value | Mode | Behavior |
| --- | --- | --- |
| `0` | **Automatic (Dusk / Night)** | Lobby, corridor, stairwell, and rooftop sign lights turn on automatically at dusk/night and off during daytime. |
| `1` | **Always On** | Public area lights stay illuminated 24/7. |
| `2` | **Always Off** | Public area lights remain turned off. |
