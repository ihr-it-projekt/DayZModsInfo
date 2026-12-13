# KitchenConfig.json & KitchenRecipesConfig.json

::: tip
Active Hotel Kitchen settings and stove recipes live in two domain-specific files:
- **Global Stove Recipes**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\KitchenRecipesConfig.json`
- **Per-Hotel Kitchen & Buffet Settings**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\KitchenConfig.json`

Managers & admins open **Kitchen Management (`TBHotelKitchenMenu`)** directly at the ground-floor kitchen stoves (`kit_stove1` / `kit_stove2`) and stock ingredients in the virtual **Kitchen Fridge** (`kit_fridge1` / `kit_fridge2`).
:::

## Global `KitchenRecipesConfig.json`

Defines all cookable stove recipes (`TBHotelKitchenRecipe`). Each recipe requires ingredient classes drawn from the Kitchen Fridge and produces warm buffet portions (`TBHotelBuffetPortion`) preserving `FoodStage` and temperature (`targetTemp`):

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "kitchenRecipes": [
        {
            "id": "rec_hot_beans", // Unique recipe ID
            "titleKey": "#TBH_Recipe_HotBeans", // Localized recipe title displayed in TBHotelKitchenMenu
            "category": "Food", // "Food" or "Drink"
            "cookSeconds": 8.0, // Continuous Hold-F cooking duration at kit_stove1 / kit_stove2
            "portionsYield": 2, // Warm buffet portions yielded when cooking completes
            "outputClass": "BakedBeansCan_Opened", // Item classname spawned when a guest claims the buffet portion
            "foodStage": 2, // DayZ FoodStageType (0 = Raw, 1 = Baked, 2 = Boiled, 3 = Dried, 4 = Burned, 5 = Rotten)
            "targetTemp": 65.0, // Initial temperature (°C) preserved in the warm buffet
            "enabled": 1, // 1 = Available in kitchen menu, 0 = Hidden
            "ingredients": [ // Required ingredients deducted from the Kitchen Fridge upon completing the cook action
                {
                    "labelKey": "#TBH_Ing_CannedBeans", // Localized ingredient label
                    "acceptedClasses": ["BakedBeansCan", "BakedBeansCan_Opened"], // Accepted fridge item base classes
                    "count": 1 // Required item quantity
                }
            ]
        }
    ]
}
```

## Per-Hotel `Hotels/<LocationName>/KitchenConfig.json`

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "kitchenFallbackEnabled": 1, // 1 = Fall back to automatic wholesale procurement when warm buffet is empty; 0 = Strict warm-buffet-only mode
    "fallbackSurchargePercent": 25, // Surcharge % added to wholesale ingredient cost when falling back without cooked buffet stock
    "fridgeSlots": 80, // Virtual Kitchen Fridge slot limit (food, drink, and recipe ingredients only)
    "buffetFreshnessHours": 36 // Hours before freshly cooked / stocked warm buffet portions expire
}
```

::: info Warm Buffet Priority
When a guest or roommate with **Half-Board** or **Full-Board** claims their daily meal at the kitchen pass-through (`kitchen_meal_pickup`), the server serves matching cooked/stocked portions from the warm buffet **first** (with zero extra wholesale charge). Only when the warm buffet is empty does `kitchenFallbackEnabled` take over (or inform the guest that the buffet is currently empty).
:::
