# TBMotorcycles

![TBMotorcycles](./Images/TBMotorcyclesLogo.png)

A complete **custom motorcycle, trike & hoverbike vehicle pack** built natively on DayZ `1.30+` (`MotorbikeScript`). Includes **9 distinct vehicle families** and **36 playable variants** featuring live 3D dual gauges & persistent 7-digit odometers, flip-up seat cargo storage, custom physical-modeling engine/starter/horn soundsets, airborne pitch stabilization, and the wheelless **Hoverbike V-74** with a transparent digital glass HUD and thruster jump.

## Features
Full list of features can be found at [Shop](https://www.themodbase.com/mods/TBMotorcycles)

## Shop Link

https://www.themodbase.com/mods/TBMotorcycles

## Support

If you need any support, please open a ticket here: https://discord.gg/kGjN6gJy3m

## Dependencies

- **Community Framework** (`JM_CF_Scripts`)
- **DayZ `1.30+`** (uses native `MotorbikeScript` single-track & multi-wheel motorcycle simulation; standalone with no `TBLib` or `TBIcons` dependency)

## How to install

See also [here](../The%20Mod%20Base/README.md)

- Take the Server PBO (`TBMotorcyclesServer`) and add it to your own server-side pack.
- Take the Client PBO (`TBMotorcyclesClient`) and add it alongside `CF` to your own client pack.
- Merge the included `types.xml` (all `36` vehicle color variants + `32` intact/ruined wheel classes) into your mission's Central Economy `types.xml`.
- Configure `cfgspawnabletypes.xml` or dynamic vehicle spawn events so spawned motorcycles receive their required wheels and core parts (`CarBattery`, `SparkPlug`, `HeadlightH7`).

::: warning Server-Authoritative Verification
`TBMotorcyclesClient` performs an automatic challenge-response authorization handshake with `TBMotorcyclesServer` on session start (works in both dedicated multiplayer and local sessions with `TBMotorcyclesServer` loaded). Make sure `TBMotorcyclesServer` is loaded on your server; otherwise vehicles remain immobilized and unverified clients are disconnected.
:::

## Vehicle Families Overview

| Family | Wheels | Variants | Gears | Redline | Fuel Tank | Flip-Up Seat Cargo | Gauges / Highlight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Classic Trike** | `3` | `6` | `5` | `5800 RPM` | `22 L` | `10x12` (`120` slots) | Analog dual pod + 7-digit odo |
| **Trike Wasteland** | `3` | `3` | `5` | `5800 RPM` | `28 L` | `10x15` (`150` slots) | Analog dual pod + offroad tread |
| **Trike Hell** | `3` | `3` | `5` | `6400 RPM` | `24 L` | `10x12` (`120` slots) | Analog dual pod + `6` exhausts |
| **Chopper** | `2` | `4` | `5` | `5600 RPM` | `18 L` | `8x8` (`64` slots) | Analog dual pod + heavy chrome |
| **Classic 50** | `2` | `4` | `5` | `5600 RPM` | `17 L` | `8x7` (`56` slots) | 1950s white dials + parallel-twin sound |
| **Enduro** | `2` | `4` | `6` | `8200 RPM` | `16 L` | `8x6` (`48` slots) | Long-travel suspension (`0.22 m` travel) |
| **Street** | `2` | `4` | `6` | `8200 RPM` | `17 L` | `8x6` (`48` slots) | `260 km/h` sport dial + streetfighter |
| **Cyber** | `2` | `4` | `6` | `8600 RPM` | `18 L` | `8x6` (`48` slots) | `280 km/h` cyan dial + LED aero frame |
| **Hoverbike V-74** | `0` (Repulsor) | `4` | `6` | `8600 RPM` | `20 L` | `8x6` (`48` slots) | Transparent glass digital HUD + Jump |

## Controls & Keybindings

- **Hoverbike Thruster Jump (`UATBMotorcyclesHoverJump`):** Default `Left Shift` (also triggered by `UAVehicleTurbo`), remappable under DayZ **Controls → TB Mods** (`inputs.xml`). Available while the Hoverbike V-74 engine is running and upright (`1.5 s` server cooldown), lifting the bike (`+4.8 m/s` vertical impulse) with thruster sound FX and afterburner flame boost.
- **Flip-Up Seat Cargo Storage:** Approach the driver seat and use the vanilla seat adjustment action (`F` — **`Adjust seat`**) to hinge the seat forward and unlock cargo access. While seated (`SeatDriver`), cargo manipulation is locked; close the seat before mounting.
- **Lights, Battery, Refueling & Recovery:**
  - Headlight (`Reflector_1_1` with `HeadlightH7`), illuminated taillight, reactive brake light, and backlit cockpit dashboard powered by a `CarBattery` (continuously recharged while engine runs) and `SparkPlug`.
  - Tipped bikes and trikes can be righted via **`Pick up motorbike`**, with automated trike safe-dismount clearance checks so riders never clip into rear fenders or props on exit.

## Documentation

- [Vehicles.md](./Vehicles.md)
- [Types.md](./Types.md)
