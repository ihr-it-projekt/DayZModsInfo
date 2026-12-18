# Types

The mod package includes a complete ready-to-use `Extra/types.xml` with **68 entries**: `36` vehicle variants and `32` intact + ruined wheel classes.

## Vehicles (`36` Classes)

| Family | Variant Class Names (`types.xml`) |
| --- | --- |
| **Classic Trike** | `TB_Motorcycles_Trike_Red`, `TB_Motorcycles_Trike_Black`, `TB_Motorcycles_Trike_Blue`, `TB_Motorcycles_Trike_Green`, `TB_Motorcycles_Trike_Yellow`, `TB_Motorcycles_Trike_White` |
| **Trike Wasteland** | `TB_Motorcycles_Trike_Wasteland_Rust`, `TB_Motorcycles_Trike_Wasteland_Camo`, `TB_Motorcycles_Trike_Wasteland_Desert` |
| **Trike Hell** | `TB_Motorcycles_Trike_Hell_Inferno`, `TB_Motorcycles_Trike_Hell_Blood`, `TB_Motorcycles_Trike_Hell_Ash` |
| **Chopper** | `TB_Motorcycles_Chopper_Black`, `TB_Motorcycles_Chopper_Red`, `TB_Motorcycles_Chopper_Green`, `TB_Motorcycles_Chopper_Blue` |
| **Classic 50** | `TB_Motorcycles_Classic50_Cherry`, `TB_Motorcycles_Classic50_Turquoise`, `TB_Motorcycles_Classic50_Black`, `TB_Motorcycles_Classic50_Cream` |
| **Enduro** | `TB_Motorcycles_Enduro_Orange`, `TB_Motorcycles_Enduro_Olive`, `TB_Motorcycles_Enduro_Blue`, `TB_Motorcycles_Enduro_Red` |
| **Street** | `TB_Motorcycles_Street_Red`, `TB_Motorcycles_Street_Black`, `TB_Motorcycles_Street_Yellow`, `TB_Motorcycles_Street_White` |
| **Cyber** | `TB_Motorcycles_Cyber_Obsidian`, `TB_Motorcycles_Cyber_White`, `TB_Motorcycles_Cyber_Crimson`, `TB_Motorcycles_Cyber_Volt` |
| **Hoverbike V-74** | `TB_Motorcycles_Hover_Scout`, `TB_Motorcycles_Hover_Sand`, `TB_Motorcycles_Hover_Stealth`, `TB_Motorcycles_Hover_Crimson` |

## Wheels (`32` Classes — Intact & Ruined)

Each wheeled motorcycle family uses dedicated front and rear wheels (`_Wheel_Front`, `_Wheel_Rear`, plus `_Wheel_Front_Ruined` and `_Wheel_Rear_Ruined`):

| Family | Intact Front Wheel | Intact Rear Wheel |
| --- | --- | --- |
| **Classic Trike** | `TB_Motorcycles_Trike_Wheel_Front` | `TB_Motorcycles_Trike_Wheel_Rear` *(2x per trike)* |
| **Trike Wasteland** | `TB_Motorcycles_Trike_WL_Wheel_Front` | `TB_Motorcycles_Trike_WL_Wheel_Rear` *(2x per trike)* |
| **Trike Hell** | `TB_Motorcycles_Trike_Hell_Wheel_Front` | `TB_Motorcycles_Trike_Hell_Wheel_Rear` *(2x per trike)* |
| **Chopper** | `TB_Motorcycles_Chopper_Wheel_Front` | `TB_Motorcycles_Chopper_Wheel_Rear` |
| **Classic 50** | `TB_Motorcycles_Classic50_Wheel_Front` | `TB_Motorcycles_Classic50_Wheel_Rear` |
| **Enduro** | `TB_Motorcycles_Enduro_Wheel_Front` | `TB_Motorcycles_Enduro_Wheel_Rear` |
| **Street** | `TB_Motorcycles_Street_Wheel_Front` | `TB_Motorcycles_Street_Wheel_Rear` |
| **Cyber** | `TB_Motorcycles_Cyber_Wheel_Front` | `TB_Motorcycles_Cyber_Wheel_Rear` |

*(Ruined counterparts append `_Ruined` to each class name above and are included in `types.xml` with `nominal = 0`.)*

::: warning Do Not Add Internal Axle or Hover Drive Classes to Loot
The hidden physics parts listed below are spawned, locked (`CanReleaseAttachment = false`), and hidden from inventory slots automatically by `TBMotorcyclesServer`. **Do NOT add them to loot spawns or trader catalogs:**
- `TB_Motorcycles_Trike_DriveAxle` / `_Ruined`
- `TB_Motorcycles_Trike_WL_DriveAxle` / `_Ruined`
- `TB_Motorcycles_Trike_Hell_DriveAxle` / `_Ruined`
- `TB_Motorcycles_Hover_Repulsor_Front` / `_Ruined`
- `TB_Motorcycles_Hover_Repulsor_Rear` / `_Ruined`
:::

## Required Vanilla Attachments

Every vehicle requires standard vanilla DayZ parts to start and light the road:
- `CarBattery`
- `SparkPlug`
- `HeadlightH7` (slot `Reflector_1_1`)

## Example `types.xml` & `cfgspawnabletypes.xml`

The included `Extra/types.xml` ships with `nominal = 0` so you can either adjust `nominal`/`restock` values for CE world spawns or keep them at `0` for trader / spawner-only servers:

```xml
<type name="TB_Motorcycles_Classic50_Cherry">
    <nominal>0</nominal>
    <lifetime>3888000</lifetime>
    <restock>0</restock>
    <min>0</min>
    <quantmin>-1</quantmin>
    <quantmax>-1</quantmax>
    <cost>100</cost>
    <flags count_in_cargo="0" count_in_hoarder="0" count_in_map="1" count_in_player="0" crafted="0" deloot="0"/>
</type>
```

Example `cfgspawnabletypes.xml` entry to spawn a complete Classic 50 or Trike via Central Economy events:

```xml
<type name="TB_Motorcycles_Classic50_Cherry">
    <attachments chance="1.00">
        <item name="TB_Motorcycles_Classic50_Wheel_Front" chance="1.00" />
    </attachments>
    <attachments chance="1.00">
        <item name="TB_Motorcycles_Classic50_Wheel_Rear" chance="1.00" />
    </attachments>
    <attachments chance="0.85">
        <item name="CarBattery" chance="1.00" />
    </attachments>
    <attachments chance="0.85">
        <item name="SparkPlug" chance="1.00" />
    </attachments>
    <attachments chance="0.70">
        <item name="HeadlightH7" chance="1.00" />
    </attachments>
</type>
```

> **Trike & Hoverbike note:** Trikes mount two rear wheels (`_Wheel_Rear` for both `RearLeft` and `RearRight` slots), while internal drive axles and Hoverbike V-74 hover drive units are attached automatically by `TBMotorcyclesServer`.
