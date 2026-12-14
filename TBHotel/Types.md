# Types

## Placement Kit & Building Class Names

- `TBHotelKit`: Placeable admin kit (`inventory_base`, `4x4` item size) used to deploy a new `Land_TB_Hotel` building with mouse-wheel rotation and the post-placement Setup Camera menu.
- `Land_TB_Hotel`: The custom 3-story hotel building class (`HouseNoDestruct`) containing `33` individually hinged doors (`Doors1`–`Doors33`), `15` dynamically stage-furnished rentable rooms, communal washroom `207`, active kitchen fridge & stoves, lobby reception/overview points, virtual wardrobes, and `93` light memory points.
- `TBHotel_Furn_*` (`19` server-managed prop classes, `scope = 1`): Non-lootable `HouseNoDestruct` dynamic furniture/carpet/antenna/clutter classes (including `TBHotel_Furn_RoofAntenna`) spawned and removed automatically by the server per Room Construction Stage (`1–4`), Building Infrastructure Upgrade (`ANTENNA`, `ROOF_LOUNGE`), or active Hygiene Defect (`do NOT add to types.xml`).

## `types.xml` Entry for `TBHotelKit`

Add `TBHotelKit` to your mission `types.xml` with `nominal = 0` if you want it spawned only by administrators (recommended), so admins can spawn the kit via admin tools or `Admin` spawn commands:

```xml
<type name="TBHotelKit">
    <nominal>0</nominal>
    <lifetime>3888000</lifetime>
    <restock>0</restock>
    <min>0</min>
    <quantmin>-1</min>
    <quantmax>-1</quantmax>
    <cost>100</cost>
    <flags count_in_cargo="0" count_in_hoarder="0" count_in_map="1" count_in_player="0" crafted="0" deloot="0"/>
    <category name="tools"/>
</type>
```

::: tip Persisting Placed Buildings
Make sure `storeHouseStateDisabled = 0;` is set in your `serverDZ.cfg`. Placed hotels are also persisted server-side in domain-split JSON files under `TBMods\Config\TBHotel\Hotels\<LocationName>\` and respawned automatically on server start if needed.
:::

## Optional Central Economy Loot (`mission_ce/`)

If you also want vanilla DayZ ground loot to spawn inside the hotel rooms and lobby/kitchen/office, refer to the included Central Economy template files in your downloaded package under `mission_ce/` (`mapgroupproto_tb_hotel.xml` and `mapgrouppos_example.xml`).
