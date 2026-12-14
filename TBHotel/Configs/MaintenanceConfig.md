# MaintenanceConfig.json

::: tip
Active Maintenance defect rules and repair spot definitions are split by domain:
- **Global Repair Spot & Defect Definitions**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\MaintenanceConfig.json`
- **Per-Hotel Maintenance Settings**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\MaintenanceConfig.json`

Managers and admins inspect active defect invoices in **Tab 8 (Hotel Budget, Taxes & Invoices)** using the **Locate** button (`TBHotelSpotMarkerHud`) and repair spots directly on site (`TBHotelActionPerformMaintenance`, playing category-specific vanilla DayZ repair foley audio across `7` `TBH_Repair_*_SoundSet` categories plus a mechanical completion sound). Admins can also edit every defect's accepted tools, required consumables, mandatory toggle, repair duration, tool damage, and savings percentage completely in-game via the **`Items`** button on each maintenance event inside **Tab 10 (Managers & Events)**.
:::

## Global `MaintenanceConfig.json`

Defines the `12` built-in repair spot templates mapped to random fault event IDs (`evt_generator` through `evt_neonsign`):

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "maintenanceDefs": [
        {
            "eventId": "evt_generator", // Matching EventTemplate ID from EventsConfig.json
            "spotId": "hotel_generator", // Internal maintenance spot / memory selection identifier
            "defectBit": 1, // Bitmask flag (see Defect Bitmask Reference below)
            "localPos": [6.25, 0.9135, 7.3495], // Hotel-local repair spot coordinates [X, Y, Z]
            "acceptedTools": [ // Allowed tool base classes (ItemBase) in hand for on-site repair
                "Wrench",
                "PipeWrench",
                "Screwdriver"
            ],
            "optionalConsumables": [ // Optional/required consumable item base classes in inventory
                "SparkPlug",
                "DuctTape"
            ],
            "requireConsumable": 1, // 1 = Requires at least one matching consumable in inventory (default for all defects with consumables), 0 = Tool only / optional
            "repairSeconds": 12.0, // Base continuous Hold-F repair duration in seconds
            "toolDamage": 8.0, // Health damage applied to the active tool upon completing repair
            "selfRepairSavingsPercent": 100 // Default % of the linked invoice waived after self-repair
        }
    ]
}
```

## Per-Hotel `Hotels/<LocationName>/MaintenanceConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "activeMaintenanceEnabled": 1, // 1 = Link the 12 fault events to active on-site self-repair spots & invoices
    "realDefectEffectsEnabled": 1, // 1 = Apply real in-world building defects while matching invoices remain unpaid
    "selfRepairSavingsPercent": 100, // 0..100% invoice amount saved when repaired on-site (100 = full waiver)
    "repairDurationScale": 1.0 // Multiplier for on-site repair Hold-F duration (e.g. 0.5 = faster, 2.0 = slower)
}
```

## Defect Bitmask Reference (`defectBit`)

| Bit | Flag | Linked Event | Active In-World Effect (`realDefectEffectsEnabled = 1`) |
| --- | --- | --- | --- |
| `1` | `GENERATOR` | `evt_generator` | Generator exhaust smoke & erratic acoustic hum stutter |
| `2` | `ELECTRIC` | `evt_electric` | Electrical sparks at lobby breaker panel & unstable room lighting flicker |
| `4` | `PLUMBING` | `evt_plumbing` | Dark plumbing drip/burst smoke; disables room bathroom faucet water actions |
| `8` | `HEATING` | `evt_heating` | Radiator steam leak at the 1st-floor east corridor cast-iron radiator (`f1_corr_rad_e`, `localPos [11.50, 4.60, 0.30]`; legacy `util_bench` configs are migrated automatically) |
| `16` | `ROOF` | `evt_roof` | Rooftop water seepage/HVAC steam particles |
| `32` | `KITCHEN` | `evt_kitchen` | Exhaust/smoke at kitchen stove spot |
| `64` | `HYGIENE` | `evt_hygiene` | Spawns temporary clutter props (`TBHotel_Furn_RubbleBox` / `RubbleBucket`) in lobby/corridor & displays a hygiene warning banner in the Room Overview |
| `128` | `LOCKSMITH` | `evt_locksmith` | Locks main front doors (`Doors1`/`Doors2`) from the outside until repaired (inside panic exit remains open!) |
| `256` | `WINDOW` | `evt_window` | Draft/dust burst particles at damaged lobby glazing |
| `512` | `FIRESAFETY` | `evt_firesafety` | Smoke/hazard marker at utility fire extinguisher spot |
| `1024` | `LAUNDRY` | `evt_laundry` | Laundry utility steam + adds a **+50% surcharge** to daily room cleaning costs |
| `2048` | `NEONSIGN` | `evt_neonsign` | Rooftop **"ОТЕЛЬ"** sign sparks and switches off completely until repaired |

## On-Site Repair Foley Audio

During continuous on-site repairs (`TBHotelActionPerformMaintenance`), the client selects a category-specific `CfgSoundSet` referencing `49` vanilla DayZ studio foley samples (`DZ\sounds\Characters\actions\...`):

| SoundSet | Repair Category | Linked Fault Events |
| --- | --- | --- |
| `TBH_Repair_Mechanical_SoundSet` | Wrenches & screwdriver work | `evt_generator`, `evt_kitchen`, `evt_firesafety` (and fallback) |
| `TBH_Repair_Electrical_SoundSet` | Pliers, screwdriver & battery spark | `evt_electric`, `evt_neonsign`, `evt_laundry` |
| `TBH_Repair_Plumbing_SoundSet` | Pipe wrench & duct/tire patching | `evt_plumbing`, `evt_heating` |
| `TBH_Repair_Hammering_SoundSet` | Heavy/light hammer strikes | `evt_roof`, `evt_window` |
| `TBH_Repair_Cleaning_SoundSet` | Disinfectant spray & scrubbing | `evt_hygiene` |
| `TBH_Repair_Locksmith_SoundSet` | Lockpicking mechanism work | `evt_locksmith` |
| `TBH_Repair_Complete_SoundSet` | Final wrench/spark/lock click | Completion one-shot for all maintenance spots |
