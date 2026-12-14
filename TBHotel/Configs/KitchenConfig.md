# KitchenConfig.json & KitchenRecipesConfig.json

::: tip
Active Hotel Kitchen settings and stove recipes live in two domain-specific files:
- **Global Stove Recipes**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\KitchenRecipesConfig.json`
- **Per-Hotel Kitchen & Buffet Settings**: `YourDayZServerProfileFolder\TBMods\Config\TBHotel\Hotels\<LocationName>\KitchenConfig.json`

Managers & admins open **Kitchen Management (`TBHotelKitchenMenu`)** directly at the ground-floor kitchen stoves (`kit_stove1` / `kit_stove2`) — including a grouped **Ready Meals in Warm Buffet** list with **Take** & **Remove** buttons — and stock ingredients in the virtual **Kitchen Fridge directly on the fridges (`kit_fridge1` / `kit_fridge2`)**. Fridge deposits accept all food and drink classes enabled in the Admin meal ingredient catalog (`MealsConfig.json`) **plus** every ingredient and output class used in enabled `KitchenRecipesConfig.json` recipes (including raw meats, fish fillets, mushrooms, vegetables, fruits, and canned foods).
:::

## Global `KitchenRecipesConfig.json`

Defines all cookable stove recipes (`TBHotelKitchenRecipe`: built-in IDs `rec_meat_pan`, `rec_veggie_stew`, `rec_mushroom_pan`, `rec_hot_canned`, `rec_hot_tea`). Each recipe requires ingredient classes drawn from the Kitchen Fridge and produces warm buffet portions (`TBHotelBuffetPortion`) preserving `FoodStage` and temperature (`targetTemp`):

```json lines
{
    "version": "1", // Internal version number - do not modify!
    "kitchenRecipes": [
        {
            "id": "rec_meat_pan", // Unique recipe ID
            "titleKey": "#TBH_RecMeatPan", // Localized recipe title displayed in TBHotelKitchenMenu
            "category": 0, // Integer TBHotelIngredientCategory: 0 = Food, 1 = Drink
            "cookSeconds": 12.0, // Continuous Hold-F cooking duration at kit_stove1 / kit_stove2
            "portionsYield": 3, // Warm buffet portions yielded when cooking completes
            "outputClass": "CowSteakMeat", // Item classname spawned when a guest claims the buffet portion
            "foodStage": 2, // DayZ FoodStageType (0 = None/Raw, 1 = Raw, 2 = Baked, 3 = Boiled, 4 = Dried, 5 = Burned, 6 = Rotten)
            "targetTemp": 62.0, // Initial temperature (°C) preserved in the warm buffet
            "enabled": 1, // 1 = Available in kitchen menu (its ingredient & output classes are automatically allowed in the Kitchen Fridge), 0 = Hidden
            "ingredients": [ // Required ingredients deducted from the Kitchen Fridge upon completing the cook action
                {
                    "labelKey": "#TBH_IngRawMeat", // Localized ingredient label
                    "acceptedClasses": [ // Accepted fridge item base classes (matches exact classname or DayZ IsKindOf inheritance)
                        "CowSteakMeat",
                        "PigSteakMeat",
                        "DeerSteakMeat",
                        "WolfSteakMeat",
                        "BearSteakMeat",
                        "GoatSteakMeat",
                        "SheepSteakMeat",
                        "ChickenBreastMeat",
                        "BoarSteakMeat",
                        "ReindeerSteakMeat",
                        "FoxSteakMeat",
                        "RabbitLegMeat",
                        "CarpFilletMeat",
                        "MackerelFilletMeat",
                        "WalleyePollockFilletMeat",
                        "SteelheadTroutFilletMeat"
                    ],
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
    "fridgeSlots": 80, // Virtual Kitchen Fridge slot limit (10..2000, editable in Tab 9; accepts Admin meal catalog items + enabled kitchen recipe ingredients/outputs)
    "buffetFreshnessHours": 36 // Hours before freshly cooked / stocked warm buffet portions expire
}
```

::: info Warm Buffet Priority & Manager Controls
When a guest or roommate with **Half-Board** or **Full-Board** claims their daily meal at the kitchen pass-through (`kitchen_meal_pickup`), the server serves matching cooked/stocked portions from the warm buffet **first** (with zero extra wholesale charge). Only when the warm buffet is empty does `kitchenFallbackEnabled` take over (or inform the guest that the buffet is currently empty). Inside `TBHotelKitchenMenu`, managers also see a grouped **Ready Meals in Warm Buffet** list where they can **Take** portions into inventory or **Remove** stale/unwanted portions, while Tab 9 displays the live **Warm Buffet stock badge**.
:::
