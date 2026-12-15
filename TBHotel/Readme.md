# TBHotel

![TBHotel](./Images/TBHotelLogo.png)

A complete **3-story Chernarus hotel & room-rental mod** for DayZ Standalone (`Land_TB_Hotel`). Players can rent individual hotel rooms directly at the door, store gear in virtual room wardrobes, share access via Guest Passes, and control every light in their room from an interactive wall console — while server administrators place, adjust, and configure every hotel completely in-game.

## Features
Full list of features can be found at [Shop](https://www.themodbase.com/mods/TBHotel)

## Shop Link

https://www.themodbase.com/mods/TBHotel

## Support

If you need any support, please open a ticket here: https://discord.gg/kGjN6gJy3m

## Youtube

https://youtu.be/xUJrp17CDYo

## Dependencies

- **TBLib** (`TBLibClient`)
- **TBIcons** (`TBIconsClient`)
- **Community Framework** (`JM_CF_Scripts`)

## How to install

See also [here](../The%20Mod%20Base/README.md)

- Take the Server PBO (`TBHotelServer`) and add it to your own server-side pack.
- Take the Client PBO (`TBHotelClient`), `TBLibClient`, and `TBIconsClient` and add them to your own client pack.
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
