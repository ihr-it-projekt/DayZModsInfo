# MealsConfig.json

::: tip
Kitchen catering defaults, the global admin ingredient catalog, and per-hotel Half-Board / Full-Board menus are stored in their own domain files:
- **Global Catalog & Defaults**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\MealsConfig.json`
- **Per-Hotel Catering & Menus**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\MealsConfig.json`

Edit these live in **Tab 9 (Meals & Catering)** in the [Admin Menu](../AdminMenu.md).
:::

## Global `MealsConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "defaultMealSystemEnabled": 1, // Default kitchen catering system toggle for newly placed hotels
    "defaultHalfBoardPrice": 150, // Default Half-Board surcharge per booking period
    "defaultFullBoardPrice": 300, // Default Full-Board surcharge per booking period
    "defaultHalfBoardMealsPerDay": 1, // Default daily Half-Board pickups per room
    "defaultFullBoardMealsPerDay": 2, // Default daily Full-Board pickups per room
    "mealIngredients": [ // Global admin ingredient catalog (category: 0 = Food, 1 = Drink) + wholesale purchase prices
        {
            "className": "BakedBeansCan",
            "category": 0,
            "purchasePrice": 45,
            "enabled": 1
        },
        {
            "className": "SodaCan_Cola",
            "category": 1,
            "purchasePrice": 25,
            "enabled": 1
        }
    ]
}
```

## Per-Hotel `Hotels/<LocationName>/MealsConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "mealSystemEnabled": 1, // 1 = Enable Half-Board / Full-Board meal booking & kitchen_meal_pickup action
    "halfBoardPricePerPeriod": 150, // Surcharge per booking period for Half-Board
    "fullBoardPricePerPeriod": 300, // Surcharge per booking period for Full-Board
    "halfBoardMealsPerDay": 1, // Daily kitchen pickups per room for Half-Board tenants & roommates
    "fullBoardMealsPerDay": 2, // Daily kitchen pickups per room for Full-Board tenants & roommates
    "halfBoardFoods": [], // Custom food classnames for Half-Board (empty = auto-pool from global mealIngredients)
    "halfBoardDrinks": [], // Custom drink classnames for Half-Board (empty = auto-pool)
    "fullBoardFoods": [], // Custom food classnames for Full-Board (empty = auto-pool)
    "fullBoardDrinks": [] // Custom drink classnames for Full-Board (empty = auto-pool)
}
```
