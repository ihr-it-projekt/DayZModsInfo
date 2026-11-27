# AdventCalendarConfig.json

::: tip
File is located in `YourDayZServerProfileFolder\TBMods\Config\TBAdventCalendar\AdventCalendarConfig.json`.
All global settings can also be edited live in-game via the [Admin Menu](../AdminMenu.md).
:::

## Global Settings

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `version` | string | `"2"` | Internal migration version — **do not modify**. |
| `Enabled` | 0 / 1 | `1` | Globally enables (`1`) or disables (`0`) the Advent Calendar. |
| `UseUTC` | 0 / 1 | `0` | `0` = local server system time, `1` = UTC time for date checks. |
| `EventMonth` | int (`1-12`) | `12` | Month in which the calendar is active (`12` = December). |
| `StartDay` | int (`1-31`) | `1` | First day of `EventMonth` when doors can be opened. |
| `EndDay` | int (`1-31`) | `26` | Last day of `EventMonth` when doors can be opened (can extend past 24 for catch-up). |
| `AllowCatchUp` | 0 / 1 | `0` | `0` = doors can only be opened on their exact matching calendar day. `1` = players may also open past unopened doors. |
| `MaxCatchUpDays` | int | `-1` | Only applies when `AllowCatchUp = 1`. `-1` = all past doors in the event; `N` (e.g. `2`) = up to `N` days in the past. |
| `HideRewardsBeforeOpen` | 0 / 1 | `1` | `1` = Mystery Mode (shows gift overlay until opened). `0` = Preview Mode (players can browse 3D previews before opening). |
| `ShowLoginReminder` | 0 / 1 | `1` | Sends a notification on login if today's door is ready to open (players can opt out via the Reminder toggle in the header). |
| `DebugOverrideDay` | int (`0-24`) | `0` | `0` = disabled (uses real server date). `1-24` = simulates that calendar day for testing outside December. |

## Day & Reward Structure

Each entry in `Days` configures one calendar door (`Day` `1` to `24`):

- **`Day`**: Door number (`1`–`24`).
- **`Title`**: Display title or localization key (e.g. `"#TBAC_Day_6"` or `"St. Nicholas Special"`).
- **`Icon`**: Icon filename (without `.paa`) from `TBIconsClient/data/` (e.g. `"present"`, `"santa-hat"`, `"snowflake-1"`, `"pine-tree"`, `"candle-light"`, `"candy-canes"`, `"snowman"`, `"gingerbread-man"`, `"ringing-bell"`, `"wrapping-star"`, `"sparkles"`).
- **`IsHighlight`**: `1` applies the festive gold special frame to the door tile (automatically applied to Day 24 as well).
- **`RewardVariations`**: Array of reward sets. If a door has **1** variation, the player always receives that set. If it has **multiple** variations, the server randomly picks one weighted by `Weight`.
  - **`SetName`**: Label shown in logs, admin details, and preview mode.
  - **`Weight`**: Relative probability weight (minimum `1`).
  - **`RewardOptions`**: Items granted by this set:
    - **`Type`**: DayZ item classname (e.g. `"M4A1"`, `"TacticalBaconCan"`).
    - **`QuantityInPercent`**: Fill level / stack percentage (`1.0` – `100.0`).
    - **`Count`**: Number of items to spawn (default `1`).
    - **`Attachments`**: Optional list of attachment classnames spawned directly onto the item.

### CompletionBonus

Optional `RewardCombination` automatically granted when a player opens all **24** doors in the current season year. Set `RewardOptions` to `[]` to disable.

## Example Config

```json lines
{
    "version": "2", // Internal version number - do not modify!
    "isInitialized": 1, // Internal flag - do not modify!
    "Enabled": 1, // 0 = disabled, 1 = enabled
    "UseUTC": 0, // 0 = local server time, 1 = UTC
    "EventMonth": 12, // 12 = December
    "StartDay": 1, // First active day of EventMonth
    "EndDay": 26, // Last active day of EventMonth
    "AllowCatchUp": 0, // 0 = exact calendar day only, 1 = allow opening past doors
    "MaxCatchUpDays": -1, // -1 = unlimited past days (when AllowCatchUp = 1)
    "HideRewardsBeforeOpen": 1, // 1 = mystery overlay before opening, 0 = show 3D preview
    "ShowLoginReminder": 1, // 1 = notify player on login if today's door is ready
    "DebugOverrideDay": 0, // 0 = off, 1-24 = simulate that calendar day for testing
    "Days": [
        {
            "Day": 1,
            "Title": "#TBAC_Day_1",
            "Icon": "snowflake-1",
            "IsHighlight": 0,
            "RewardVariations": [
                {
                    "SetName": "Warm Start",
                    "Weight": 100,
                    "RewardOptions": [
                        {
                            "Type": "Heatpack",
                            "QuantityInPercent": 100.0,
                            "Count": 2,
                            "Attachments": []
                        },
                        {
                            "Type": "TacticalBaconCan",
                            "QuantityInPercent": 100.0,
                            "Count": 1,
                            "Attachments": []
                        }
                    ]
                }
            ]
        },
        {
            "Day": 24,
            "Title": "#TBAC_Day_24",
            "Icon": "present",
            "IsHighlight": 1,
            "RewardVariations": [
                {
                    "SetName": "Christmas Eve M4A1",
                    "Weight": 50,
                    "RewardOptions": [
                        {
                            "Type": "M4A1",
                            "QuantityInPercent": 100.0,
                            "Count": 1,
                            "Attachments": [
                                "M4_OEBttstck",
                                "M4_PlasticHndgrd",
                                "ACOGOptic",
                                "Mag_STANAG_30Rnd"
                            ]
                        },
                        {
                            "Type": "AmmoBox_556x45_20Rnd",
                            "QuantityInPercent": 100.0,
                            "Count": 3,
                            "Attachments": []
                        }
                    ]
                },
                {
                    "SetName": "Christmas Eve AKM",
                    "Weight": 50,
                    "RewardOptions": [
                        {
                            "Type": "AKM",
                            "QuantityInPercent": 100.0,
                            "Count": 1,
                            "Attachments": [
                                "AK_WoodBttstck",
                                "AK_WoodHndgrd",
                                "KobraOptic",
                                "Mag_AKM_30Rnd"
                            ]
                        },
                        {
                            "Type": "AmmoBox_762x39_20Rnd",
                            "QuantityInPercent": 100.0,
                            "Count": 3,
                            "Attachments": []
                        }
                    ]
                }
            ]
        }
    ],
    "CompletionBonus": {
        "SetName": "#TBAC_CompletionBonus",
        "Weight": 100,
        "RewardOptions": [
            {
                "Type": "PlateCarrierVest",
                "QuantityInPercent": 100.0,
                "Count": 1,
                "Attachments": []
            },
            {
                "Type": "NVGoggles",
                "QuantityInPercent": 100.0,
                "Count": 1,
                "Attachments": []
            }
        ]
    }
}
```
