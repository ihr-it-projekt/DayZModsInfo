# RoomUpgradesConfig.json

::: tip
Room Construction Stages (`0–4`), dynamic furniture unlocks, and material requirements live in two domain files:
- **Global Stage Definitions & Materials**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\RoomUpgradesConfig.json`
- **Per-Hotel Upgrade Policy & Starter Rooms**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\RoomUpgradesConfig.json`

Admins can toggle `Room Upgrade Mode` & checkout reset in **Tab 2 (Hotel Settings)** and live-set any room's stage (`- Stage` / `+ Stage`) in **Tab 1 (Rooms & Floor Plan)**. Delivering materials and completing upgrades recursively scan the upgrading player's full inventory (hands, clothing, backpack, and nested cargo — plus Hotel Material Storage for managers), automatically deducting any remaining required items upon completion.
:::

## Global `RoomUpgradesConfig.json`

Defines construction stage titles, upgrade money costs, required building materials (`TBHotelUpgradeMatReq`), and room feature unlocks (`Stage 1` through `Stage 4`):

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "roomStageDefs": [
        {
            "stage": 1, // Target stage (1 = Basic Room, 2 = Comfort Room, 3 = Premium Room, 4 = Luxury Suite)
            "titleKey": "#TBH_Stage1Name", // Localized stage title
            "moneyCost": 500, // Monetary upgrade fee (charged from Hotel Budget or upgrading player)
            "bonusStorageSlots": 0, // Additive virtual wardrobe slots unlocked at this stage
            "bonusRoommates": 0, // Additive Guest Pass slots unlocked at this stage
            "unlocksDimmer": 0, // 1 = Unlocks dim nightlight mode in TBHotelLightMenu (default enabled at Stage 2+)
            "unlocksAutoClose": 0, // 1 = Unlocks per-room Door Auto-Close toggle (default enabled at Stage 3+)
            "unlocksDnd": 0, // 1 = Unlocks Do Not Disturb (DND) status toggle (default enabled at Stage 3+)
            "unlocksChocolate": 0, // 1 = Enables Welcome Chocolate pillow spawn on booking (default enabled at Stage 3+)
            "materials": [ // Building materials delivered into the room's upgrade buffer or pulled directly from player inventory on completion
                { "className": "WoodenPlank", "count": 8 },
                { "className": "Nail", "count": 20 }
            ]
        }
    ]
}
```

## Per-Hotel `Hotels/<LocationName>/RoomUpgradesConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "roomUpgradeMode": 0, // Upgrade permission mode (see table below)
    "resetTenantUpgradesOnCheckout": 0, // 1 = Revert tenant-funded upgrades back to pre-rental baseline on checkout/expiry; 0 = Keep upgrades permanently
    "starterStage1Rooms": [ // Rooms initialized at Stage 1 instead of Stage 0 when a new hotel is created
        101,
        102,
        105,
        106
    ]
}
```

## Enum Reference (`roomUpgradeMode`)

| Value | Constant | Behavior |
| --- | --- | --- |
| `0` | `MANAGER_ONLY` | Only Hotel Managers (paying from Hotel Budget) and Admins can deliver materials and upgrade rooms. |
| `1` | `TENANT_ALLOWED` | Tenants can build out their rented room from `Stage 1` up to `Stage 4` (Managers handle `Stage 0 -> 1`). |
| `2` | `BOTH` | Both Managers/Admins and active Tenants can deliver materials and upgrade rooms. |
| `3` | `DISABLED` | Construction progression is disabled; all `15` rooms initialize immediately at **Stage 4 (Full Furnished)** on creation. |
