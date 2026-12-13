# EventsConfig.json

::: tip
Random hotel event rules, invoice due/overdue thresholds, and global event templates live in dedicated domain files:
- **Global Defaults & Event Templates**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\EventsConfig.json`
- **Per-Hotel Schedule & Invoice Rules**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\EventsConfig.json`

Edit these live in **Tab 10 (Managers & Events)** in the [Admin Menu](../AdminMenu.md).
:::

## Global `EventsConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "defaultRandomEventsEnabled": 1, // Default random events toggle for newly placed hotels
    "defaultPositiveEventsEnabled": 0, // Default positive grant/tip/VIP bonus events toggle
    "defaultEventIntervalHours": 12, // Default hours between random event checks
    "defaultEventChancePercent": 45, // Default percentage chance per check to trigger an event
    "defaultMaxOpenInvoices": 10, // Default open invoice cap before random rolls pause
    "defaultInvoiceDueHours": 72, // Default hours before an unpaid invoice turns overdue
    "defaultOverduePenaltyPercent": 10, // Default one-time penalty (%) when an invoice turns overdue
    "defaultBlockWithdrawWhenOverdue": 1, // 1 = Block non-admin managers from withdrawing funds while overdue invoices exist
    "eventTemplates": [ // Global weighted event pool (12 built-in negative, 3 built-in positive + custom invoices)
        {
            "id": "evt_generator",
            "isCustom": 0,
            "isPositive": 0,
            "enabled": 1,
            "title": "#TBH_Evt_Generator",
            "description": "#TBH_EvtDesc_Generator",
            "minCost": 350,
            "maxCost": 650,
            "weight": 10
        }
    ]
}
```

## Per-Hotel `Hotels/<LocationName>/EventsConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "randomEventsEnabled": 1, // 1 = Enable periodic weighted random invoice/bonus events for this hotel
    "positiveEventsEnabled": 0, // 1 = Include positive bonus templates in this hotel's random roll pool
    "eventIntervalHours": 12, // Minimum hours between random event rolls
    "eventTriggerChancePercent": 45, // % chance per roll to trigger an event
    "maxOpenInvoices": 10, // Maximum unpaid open invoices before new random rolls pause
    "invoiceDueHours": 72, // Hours until an unpaid invoice becomes overdue
    "overduePenaltyPercent": 10, // Late penalty (%) applied once when an invoice turns overdue
    "blockWithdrawWhenOverdue": 1 // 1 = Block non-admin budget withdrawals while overdue invoices exist
}
```
