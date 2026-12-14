# BuildingUpgradesConfig.json

::: tip
Hotel-wide Exterior & Lobby Infrastructure Upgrades (`5` upgrades total) are configured across two domain files:
- **Global Upgrade Definitions & Material Costs**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\BuildingUpgradesConfig.json`
- **Per-Hotel Enable Flag & Starter Mask**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\BuildingUpgradesConfig.json`

Managers build upgrades inside **Tab 2 (Hotel Settings → Hotel Infrastructure Upgrades)** — where readiness highlights live and the **Build** button automatically disables/grays out when prerequisites, materials, or money are missing — using scavenged materials (drawn automatically from the **Hotel Material Storage Cabinet** in the Manager's Office / Utility Room plus the player's inventory) and Hotel Budget or personal cash. Inside the **Material Storage (`Open Hotel Material Storage`)**, only upgrade materials can be deposited, a live bottom checklist displays exact missing quantities for every unfinished building upgrade, and managers can **Direct Build** ready upgrades straight from the storage menu. Server Admins can toggle individual upgrades directly, edit upgrade costs & material requirements live via the **`Edit` Modal (`TBHotelBuildingUpgradeEditModal`)**, configure **`materialStorageSlots`** (`10–2000`, default `120`), or disable the upgrade progression system per hotel (unlocking all 5 features immediately).

*Note: The rear static backup generator & fuel canopy remain permanently built and active and are intentionally excluded from building upgrades.*
:::

## Global `BuildingUpgradesConfig.json`

Defines the available infrastructure upgrades (`upg_roof_sign`, `upg_sign_lights`, `upg_antenna`, `upg_lobby_audio`, `upg_roof_lounge`), bitmask flags, prerequisite dependencies, monetary costs, and required building materials:

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "buildingUpgradeDefs": [
        {
            "id": "upg_roof_sign", // Unique upgrade identifier
            "bit": 1, // Bitmask flag (see Bitmask Reference below)
            "requiredBit": 0, // Prerequisite upgrade bit (e.g. 1 requires ROOF_SIGN before SIGN_LIGHTS)
            "titleKey": "#TBH_BldgUpg_RoofSign", // Localized upgrade title
            "descKey": "#TBH_BldgUpgDesc_RoofSign", // Localized short description
            "moneyCost": 800, // Monetary cost (charged from Hotel Budget if funded & managers assigned, else Manager's personal money)
            "materials": [ // Required inventory items consumed on installation
                { "className": "MetalPlate", "count": 4 },
                { "className": "Nail", "count": 20 }
            ]
        },
        {
            "id": "upg_sign_lights",
            "bit": 2,
            "requiredBit": 1, // Requires upg_roof_sign
            "titleKey": "#TBH_BldgUpg_SignLights",
            "descKey": "#TBH_BldgUpgDesc_SignLights",
            "moneyCost": 650,
            "materials": [
                { "className": "CableReel", "count": 1 },
                { "className": "Battery9V", "count": 2 }
            ]
        }
    ]
}
```

### Bitmask & Feature Reference (`TBHotelBuildingUpgradeFlag`)

| Bit | Constant | Upgrade ID | Default Cost | Default Materials | World & Gameplay Effect |
| --- | --- | --- | --- | --- | --- |
| `1` | `ROOF_SIGN` | `upg_roof_sign` | `800` | `4× MetalPlate`, `20× Nail` | Reveals the 3D rooftop **`ОТЕЛЬ`** sign and metal truss frame (`upg_roof_sign`). |
| `2` | `SIGN_LIGHTS` | `upg_sign_lights` | `650` | `1× CableReel`, `2× Battery9V` | Requires `ROOF_SIGN` (`1`). Reveals the 3 rooftop sign floodlights & `"ОТКРЫТО 24ч"` entrance plaque (`upg_sign_lights`) and enables dynamic `sign_spot_1..3` lighting (+ enables `evt_neonsign` random fault). |
| `4` | `ANTENNA` | `upg_antenna` | `900` | `3× MetalPlate`, `1× CableReel` | Spawns `TBHotel_Furn_RoofAntenna` on the penthouse roof, activates the pulsing red aviation obstruction beacon, and enables CRT TV reception & audio in Suites `105`, `108`, `205`, `208`. |
| `8` | `LOBBY_AUDIO` | `upg_lobby_audio` | `750` | `1× CableReel`, `1× Battery9V` | Reveals the 4 ground-floor lobby PA ceiling speakers (`upg_lobby_speakers`) and unlocks lobby background music playback (`TBHotelLobbyMusicPanel`). |
| `16` | `ROOF_LOUNGE` | `upg_roof_lounge` | `400` | `4× WoodenPlank`, `15× Nail` | Spawns the wooden rooftop viewing table (`TBHotel_Furn_TableRoom`) and two chairs (`2× TBHotel_Furn_Chair`). |

## Per-Hotel `Hotels/<LocationName>/BuildingUpgradesConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "buildingUpgradesEnabled": 1, // 1 = Progression active (Manager must build upgrades), 0 = Disabled (all 5 features / bitmask 31 unlocked automatically)
    "starterBuildingUpgradesMask": 0, // Bitmask pre-installed when a new hotel is created (0 = none, 31 = all 5 built from start)
    "materialStorageSlots": 120 // Virtual Hotel Material Storage slot capacity (10..2000, configurable in Tab 2)
}
```
