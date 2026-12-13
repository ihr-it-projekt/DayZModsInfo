# ManagerConfig.json

::: tip
Manager, budget, tax, and daily operating fee settings are split cleanly by scope:
- **Global Defaults**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\ManagerConfig.json` (used when placing new hotels)
- **Per-Hotel**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\ManagerConfig.json`

All values can be configured live in **Tab 3 (Global)** and **Tab 10 (Managers & Events)** in the [Admin Menu](../AdminMenu.md).
:::

## Global `ManagerConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "defaultTaxRatePercent": 10, // Default tax rate (%) deducted automatically from booking revenue entering Hotel Budget
    "defaultBudgetCurrencyType": "default", // Default budget currency ID from Global CurrencyConfig.json
    "defaultDailyCleaningCost": 50, // Default daily cleaning fee charged per currently rented room
    "defaultDailyVacancyCost": 35, // Default daily maintenance fee charged per unrented room past vacancy threshold
    "defaultVacancyFeeAfterDays": 7, // Default unrented days before daily vacancy fees start
    "defaultDailyBaseOperatingCost": 100, // Default daily fixed operating overhead for newly placed hotels
    "defaultLockManagerOffice": 1 // 1 = Restrict Doors8 (Manager Office) to Managers & Hotel Admins by default
}
```

## Per-Hotel `Hotels/<LocationName>/ManagerConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "managers": [ // Appointed Hotel Managers bound strictly by Steam64-ID
        {
            "steamId": "76561198000000000", // 17-character Steam64-ID
            "name": "ExampleManager", // Display name shown in Admin UI
            "canWithdrawBudget": 1 // 1 = Allowed to withdraw from hotel budget, 0 = deposit & invoice payment only
        }
    ],
    "taxRatePercent": 10, // Tax rate (%) deducted from room/meal revenue entering Hotel Budget
    "budgetCurrencyType": "default", // Currency ID used for daily fees, taxes, and event invoices
    "dailyCleaningCostPerRoom": 50, // Daily cleaning fee per currently rented room
    "dailyVacancyCleaningCostPerRoom": 35, // Daily maintenance fee per room unrented longer than vacancyFeeAfterDays
    "vacancyFeeAfterDays": 7, // Days unrented before daily vacancy maintenance begins
    "dailyBaseOperatingCost": 100, // Daily fixed operating overhead charged to Hotel Budget
    "lockManagerOfficeForManagers": 1 // 1 = Doors8 restricted to appointed Managers & Admins (inside panic lock remains open)
}
```
