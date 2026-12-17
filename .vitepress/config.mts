import { defineConfig } from 'vitepress'
import lightbox from "vitepress-plugin-lightbox"
import llmstxt, { copyOrDownloadAsMarkdownButtons } from 'vitepress-plugin-llms'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
  srcDir: ".",
  vite: {
    plugins: [llmstxt()],
  },
  title: "by TheBuster",
  description: "Docs for The Mod Base mods",
  markdown: {
    config: (md) => {
      // Use lightbox plugin
      md.use(lightbox, {});
      md.use(copyOrDownloadAsMarkdownButtons)
    },
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: { src: '/logo.png', alt: 'The Mod Base' },
    nav: [
      { text: 'Home', link: '/' },
    ],

    sidebar: [
      {
        items: [
          {
            text: 'General Setup for Mods', link: '/The Mod Base/README.md', collapsed: false, items: [
              { text: 'Add a Mod to a Server', link: '/The Mod Base/AddToServer.md' },
              { text: 'Download a Mod', link: '/The Mod Base/Download.md' },
              { text: 'Publish a Server Mod Package', link: '/The Mod Base/PublishAServerModPackage.md' },
              { text: 'Config a Server at TheModBase.com', link: '/The Mod Base/ConfigAServerAtTheModBaseCom.md' },
              { text: 'Share Access', link: '/The Mod Base/ShareAccess.md' },
              { text: 'Known Issues', link: '/The Mod Base/KnownIssues.md' },
            ]
          },
          {
            text: 'Mods', link: '/The Mod Base/README.md', collapsed: false, items: [
              {
                text: 'AdventCalendar', link: '/TBAdventCalendar/Readme.md', collapsed: true, items: [
                  { text: 'AdminMenu', link: '/TBAdventCalendar/AdminMenu.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'AdventCalendarConfig', link: '/TBAdventCalendar/Configs/AdventCalendarConfig.md' },
                      { text: 'Logger', link: '/TBAdventCalendar/Configs/Logger.md' },
                    ]
                  }
                ]
              },
              {
                text: 'BasicNeeds', link: '/BasicNeeds/Readme.md', collapsed: true, items: [
                  { text: 'FAQ', link: '/BasicNeeds/FAQ.md' },
                  { text: 'Types', link: '/BasicNeeds/Types.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'BodyZoneConfigs', link: '/BasicNeeds/Configs/BodyZoneConfigs.md' },
                      { text: 'BodyZones', link: '/BasicNeeds/Configs/BodyZones.md' },
                      { text: 'Config', link: '/BasicNeeds/Configs/Config.md' },
                      { text: 'DiseaseConfig', link: '/BasicNeeds/Configs/DiseaseConfig.md' },
                      { text: 'DryerConfig', link: '/BasicNeeds/Configs/DryerConfig.md' },
                      { text: 'HudColorConfig', link: '/BasicNeeds/Configs/HudColorConfig.md' },
                      { text: 'ReputationConfig', link: '/BasicNeeds/Configs/ReputationConfig.md' },
                      { text: 'StaticDryerConfig', link: '/BasicNeeds/Configs/StaticDryerConfig.md' },
                      { text: 'StaticWashingPlaces', link: '/BasicNeeds/Configs/StaticWashingPlaces.md' },
                      { text: 'WashingMachineConfig', link: '/BasicNeeds/Configs/WashingMachineConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'CarDealer', link: '/TBCarDealer/Readme.md', collapsed: true, items: [
                  { text: 'Types', link: '/TBCarDealer/Types.md' },
                  { text: 'FAQ', link: '/TBCarDealer/FAQ.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'CarConfigs', link: '/TBCarDealer/Configs/CarConfigs.md' },
                      { text: 'DealerPointConfig', link: '/TBCarDealer/Configs/DealerPointConfig.md' },
                      { text: 'DealerPointsConfig', link: '/TBCarDealer/Configs/DealerPointsConfig.md' },
                      { text: 'CarCategorieOrder', link: '/TBCarDealer/Configs/CarCategorieOrder.md' },
                      { text: 'Logger', link: '/TBCarDealer/Configs/Logger.md' },
                      { text: 'PriceItems', link: '/TBCarDealer/Configs/PriceItems.md' },
                    ]
                  },
                  { text: 'ConfigEditor', link: '/TBCarDealer/ConfigEditor/Readme.md' },
                ]
              },
              {
                text: 'Carry', link: '/Carry/Readme.md', collapsed: true, items: [
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'TBCarryGlobalConfig', link: '/Carry/TBCarryGlobalConfig.md' },
                      { text: 'Logger', link: '/Carry/Logger.md' },
                    ]
                  }
                ]
              },
              {
                text: 'DailyReward', link: '/DailyReward/Readme.md', collapsed: true, items: [
                  { text: 'FAQ', link: '/DailyReward/FAQ.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'Example_Item_1', link: '/DailyReward/Configs/Example_Item_1.md' },
                      { text: 'Example_Level_Condition_1', link: '/DailyReward/Configs/Example_Level_Condition_1.md' },
                      { text: 'General', link: '/DailyReward/Configs/General.md' },
                      { text: 'Level_1_Example_Reward_1', link: '/DailyReward/Configs/Level_1_Example_Reward_1.md' },
                      { text: 'Logger', link: '/DailyReward/Configs/Logger.md' },
                      { text: 'RewardLevels', link: '/DailyReward/Configs/RewardLevels.md' },
                    ]
                  }
                ]
              },
              {
                text: 'DayZCasinoV2', link: '/DayZCasinoV2/Readme.md', collapsed: true, items: [
                  { text: 'DayZCasinoV2Config', link: '/DayZCasinoV2/Configs/DayZCasinoV2Config.md' },
                  { text: 'Types', link: '/DayZCasinoV2/Configs/types.md' },
                ]
              },
              {
                text: 'DayZLife', link: '/DayZLife/Readme.md', collapsed: true, items: [
                  { text: 'SettingUpAServer', link: '/DayZLife/SettingUpAServer.md' },
                  { text: 'Keybindings', link: '/DayZLife/Keybindings.md' },
                  { text: 'Types', link: '/DayZLife/Types.md' },
                  {
                    text: 'Configs', collapsed: true, link: '/DayZLife/Configs/Readme.md', items: [
                      { text: 'adminIds', link: '/DayZLife/Configs/adminIds.md' },
                      { text: 'arrest', link: '/DayZLife/Configs/arrest.md' },
                      { text: 'banking', link: '/DayZLife/Configs/banking.md' },
                      { text: 'BaseBuilding', link: '/DayZLife/Configs/BaseBuilding.md' },
                      { text: 'CarConfig', link: '/DayZLife/Configs/CarConfig.md' },
                      { text: 'CarTuningConfig', link: '/DayZLife/Configs/CarTuningConfig.md' },
                      { text: 'CrimeConfig', link: '/DayZLife/Configs/CrimeConfig.md' },
                      { text: 'house', link: '/DayZLife/Configs/house.md' },
                      { text: 'licence', link: '/DayZLife/Configs/licence.md' },
                      { text: 'logger', link: '/DayZLife/Configs/logger.md' },
                      { text: 'message', link: '/DayZLife/Configs/message.md' },
                      { text: 'paycheck', link: '/DayZLife/Configs/paycheck.md' },
                      { text: 'traderCategories', link: '/DayZLife/Configs/traderCategories.md' },
                      { text: 'traderPositions', link: '/DayZLife/Configs/traderPositions.md' },
                      { text: 'workZone', link: '/DayZLife/Configs/workZone.md' },
                      {
                        text: 'job', collapsed: true, items: [
                          { text: 'LoadOut', link: '/DayZLife/Configs/job/LoadOut.md' },
                          { text: 'SpawnPoints', link: '/DayZLife/Configs/job/SpawnPoints.md' },
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                text: 'DynamicTrader', link: '/DynamicTrader/Readme.md', collapsed: true, items: [
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'AdminConfig', link: '/GlobalConfigs/AdminConfig.md' },
                      { text: 'CurrencyConfig', link: '/GlobalConfigs/CurrencyConfig.md' },
                      { text: 'DealerPoint', link: '/DynamicTrader/Configs/DealerPoint.md' },
                      { text: 'DealerPoints', link: '/DynamicTrader/Configs/DealerPoints.md' },
                      { text: 'Logger', link: '/DynamicTrader/Configs/Logger.md' },
                      { text: 'SafeZoneCleanUp', link: '/DynamicTrader/Configs/SafeZoneCleanUp.md' },
                      { text: 'TraderItemConfigs', link: '/DynamicTrader/Configs/TraderItemConfigs.md' },
                      { text: 'TraderItemCategorieOrder', link: '/DynamicTrader/Configs/TraderItemCategorieOrder.md' },
                      { text: 'BetterVendingMaschines', link: '/DynamicTrader/Configs/BetterVendingMaschines.md' },
                      { text: 'I want to use custom Vending Machine', link: '/DynamicTrader/Configs/IWantToUseCustomVendingMachine.md' },
                      { text: 'How to enable other mods to use reputation', link: '/GlobalConfigs/ReputationSystem/Index.md' },
                    ]
                  },
                  { text: 'Converter', link: '/DynamicTrader/Converter/Converter.md' },
                  { text: 'Add Custom Sounds for Trader Positions', link: '/DynamicTrader/AddCustomSounds.md' },
                  { text: 'Types', link: '/DynamicTrader/Types.md' },
                ]
              },
              {
                text: 'DeathInsurance', link: '/DeathInsurance/Readme.md', collapsed: true, items: [
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'Config', link: '/DeathInsurance/Configs/Config.md' },
                      { text: 'BlacklistConfig', link: '/DeathInsurance/Configs/BlacklistConfig.md' },
                      { text: 'InsurancePointConfig', link: '/DeathInsurance/Configs/InsurancePointConfig.md' },
                      { text: 'Logger', link: '/DeathInsurance/Configs/Logger.md' },
                    ]
                  },
                  { text: 'Types', link: '/DeathInsurance/Types/types.md' },
                ]
              },
              {
                text: 'GlobalConfigs', link: '/GlobalConfigs/Readme.md', collapsed: true, items: [
                  { text: 'AdminMenu', link: '/GlobalConfigs/AdminMenu.md' },
                  { text: 'AdminConfig', link: '/GlobalConfigs/AdminConfig.md' },
                  { text: 'CurrencyConfig', link: '/GlobalConfigs/CurrencyConfig.md' },
                  { text: 'Logger', link: '/GlobalConfigs/Logger.md' },
                  { text: 'NPCGearConfig', link: '/GlobalConfigs/NPCGearConfig.md' },
                  { text: 'Premium', link: '/GlobalConfigs/Premium.md' },
                  { text: 'PremiumConfig', link: '/GlobalConfigs/PremiumConfig.md' },
                  { text: 'Premium Tip4ServApiConfig', link: '/GlobalConfigs/Tip4ServApiConfig.md' },
                  { text: 'TBKeyBindsConfig', link: '/GlobalConfigs/TBKeyBindsConfig.md' },
                  { text: 'VehicleSpawnConfig', link: '/GlobalConfigs/VehicleSpawnConfig.md' },
                  { text: 'How to enable other mods to use reputation', link: '/GlobalConfigs/ReputationSystem/Index.md' },
                ]
              },
              {
                text: 'Hotel', link: '/TBHotel/Readme.md', collapsed: true, items: [
                  { text: 'AdminMenu', link: '/TBHotel/AdminMenu.md' },
                  { text: 'Types', link: '/TBHotel/Types.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'GeneralConfig', link: '/TBHotel/Configs/GeneralConfig.md' },
                      { text: 'LoggingConfig', link: '/TBHotel/Configs/LoggingConfig.md' },
                      { text: 'ManagerConfig', link: '/TBHotel/Configs/ManagerConfig.md' },
                      { text: 'MealsConfig', link: '/TBHotel/Configs/MealsConfig.md' },
                      { text: 'EventsConfig', link: '/TBHotel/Configs/EventsConfig.md' },
                      { text: 'MaintenanceConfig', link: '/TBHotel/Configs/MaintenanceConfig.md' },
                      { text: 'KitchenConfig', link: '/TBHotel/Configs/KitchenConfig.md' },
                      { text: 'RoomUpgradesConfig', link: '/TBHotel/Configs/RoomUpgradesConfig.md' },
                      { text: 'BuildingUpgradesConfig', link: '/TBHotel/Configs/BuildingUpgradesConfig.md' },
                      { text: 'HotelConfig', link: '/TBHotel/Configs/HotelConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'JewelsOfSurvival', link: '/TBJewelsOfSurvival/Readme.md', collapsed: true, items: [
                  { text: 'Effects', link: '/TBJewelsOfSurvival/Effects.md' },
                  { text: 'Types', link: '/TBJewelsOfSurvival/Types.md' },
                  {
                    text: 'Rings', collapsed: true, items: [
                      { text: 'TBJOFRingOfAir', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfAir.md' },
                      { text: 'TBJOFRingOfAttack', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfAttack.md' },
                      { text: 'TBJOFRingOfDefense', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfDefense.md' },
                      { text: 'TBJOFRingOfDepths', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfDepths.md' },
                      { text: 'TBJOFRingOfDestiny', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfDestiny.md' },
                      { text: 'TBJOFRingOfDragonBlood', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfDragonBlood.md' },
                      { text: 'TBJOFRingOfEagleEye', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfEagleEye.md' },
                      { text: 'TBJOFRingOfEmber', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfEmber.md' },
                      { text: 'TBJOFRingOfFire', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfFire.md' },
                      { text: 'TBJOFRingOfForge', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfForge.md' },
                      { text: 'TBJOFRingOfFury', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfFury.md' },
                      { text: 'TBJOFRingOfLife', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfLife.md' },
                      { text: 'TBJOFRingOfNature', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfNature.md' },
                      { text: 'TBJOFRingOfOwl', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfOwl.md' },
                      { text: 'TBJOFRingOfPerseverance', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfPerseverance.md' },
                      { text: 'TBJOFRingOfShadow', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfShadow.md' },
                      { text: 'TBJOFRingOfStone', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfStone.md' },
                      { text: 'TBJOFRingOfTitan', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfTitan.md' },
                      { text: 'TBJOFRingOfValor', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfValor.md' },
                      { text: 'TBJOFRingOfWater', link: '/TBJewelsOfSurvival/Rings/TBJOFRingOfWater.md' },
                    ]
                  },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'AnvilConfig', link: '/TBJewelsOfSurvival/Configs/AnvilConfig.md' },
                      { text: 'GrinderConfig', link: '/TBJewelsOfSurvival/Configs/GrinderConfig.md' },
                      { text: 'GrinderRecipeConfiguration', link: '/TBJewelsOfSurvival/Configs/GrinderRecipeConfiguration.md' },
                      { text: 'JewelRecoveryConfig', link: '/TBJewelsOfSurvival/Configs/JewelRecoveryConfig.md' },
                      { text: 'JewelsConfig', link: '/TBJewelsOfSurvival/Configs/JewelsConfig.md' },
                      { text: 'MineConfig', link: '/TBJewelsOfSurvival/Configs/MineConfig.md' },
                      { text: 'OreChanceConfig', link: '/TBJewelsOfSurvival/Configs/OreChanceConfig.md' },
                      { text: 'OreSpawnAreasConfig', link: '/TBJewelsOfSurvival/Configs/OreSpawnAreasConfig.md' },
                      { text: 'ReputationConfig', link: '/TBJewelsOfSurvival/Configs/ReputationConfig.md' },
                      { text: 'RingEnableConfig', link: '/TBJewelsOfSurvival/Configs/RingEnableConfig.md' },
                      { text: 'SmelterConfig', link: '/TBJewelsOfSurvival/Configs/SmelterConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'Motorcycles', link: '/TBMotorcycles/Readme.md', collapsed: true, items: [
                  { text: 'Vehicles', link: '/TBMotorcycles/Vehicles.md' },
                  { text: 'Types', link: '/TBMotorcycles/Types.md' },
                ]
              },
              {
                text: 'RealEstate', link: '/RealEstate/Readme.md', collapsed: true, items: [
                  { text: 'GlobalRaidConfig', link: '/RealEstate/Configs/GlobalRaidConfig.md' },
                  { text: 'house', link: '/RealEstate/Configs/house.md' },
                  { text: 'HouseDefinition', link: '/RealEstate/Configs/HouseDefinition.md' },
                  { text: 'houseExtension', link: '/RealEstate/Configs/houseExtension.md' },
                  { text: 'logger', link: '/RealEstate/Configs/logger.md' },
                  { text: 'SpawnPoint', link: '/RealEstate/Configs/SpawnPoint.md' },
                ]
              },
              {
                text: 'RevivePlayer', link: '/RevivePlayer/Readme.md', collapsed: true, items: [
                  { text: 'FAQ', link: '/RevivePlayer/FAQ.md' },
                  { text: 'Types', link: '/RevivePlayer/Types.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'logger', link: '/RevivePlayer/Configs/logger.md' },
                      { text: 'GeneralConfig', link: '/RevivePlayer/Configs/GeneralConfig.md' },
                      { text: 'HospitalReviveConfig', link: '/RevivePlayer/Configs/HospitalReviveConfig.md' },
                      { text: 'HospitalReviveConfigPremium', link: '/RevivePlayer/Configs/HospitalReviveConfig.md' },
                      { text: 'MedicReviveConfig', link: '/RevivePlayer/Configs/MedicReviveConfig.md' },
                      { text: 'MedicReviveConfigPremium', link: '/RevivePlayer/Configs/MedicReviveConfig.md' },
                      { text: 'RealEstateReviveConfig', link: '/RevivePlayer/Configs/RealEstateReviveConfig.md' },
                      { text: 'RealEstateReviveConfigPremium', link: '/RevivePlayer/Configs/RealEstateReviveConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'StaticLights', link: '/TBStaticLights/Readme.md'
              },
              {
                text: 'SecondHandMarket', link: '/TBSecondHandMarket/Readme.md', collapsed: true, items: [
                  { text: 'Types', link: '/TBSecondHandMarket/Types.md' },
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'BulletinBoard', link: '/TBSecondHandMarket/Configs/BulletinBoard.md' },
                      { text: 'DealerPoints', link: '/TBSecondHandMarket/Configs/DealerPoints.md' },
                      { text: 'GeneralConfig', link: '/TBSecondHandMarket/Configs/GeneralConfig.md' },
                      { text: 'GlobalStallConfig', link: '/TBSecondHandMarket/Configs/GlobalStallConfig.md' },
                      { text: 'ItemBlackList', link: '/TBSecondHandMarket/Configs/ItemBlackList.md' },
                      { text: 'ItemPriceConfig', link: '/TBSecondHandMarket/Configs/ItemPriceConfig.md' },
                      { text: 'ItemsCategory', link: '/TBSecondHandMarket/Configs/ItemsCategory.md' },
                      { text: 'ItemWhiteList', link: '/TBSecondHandMarket/Configs/ItemWhiteList.md' },
                      { text: 'Logger', link: '/TBSecondHandMarket/Configs/Logger.md' },
                      { text: 'StallConfig', link: '/TBSecondHandMarket/Configs/StallConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'LuckySurvivor', link: '/TBSurvivorLuck/Readme.md', collapsed: true, items: [
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'ScratchCardConfig', link: '/TBSurvivorLuck/Configs/ScratchCardConfig.md' },
                    ]
                  }
                ]
              },
              {
                text: 'VehicleLockSystem', link: '/TBVehicleLockSystem/Readme.md', collapsed: true, items: [
                  { text: 'GeneralConfig', link: '/TBVehicleLockSystem/Configs/GeneralConfig.md' },
                  { text: 'LoggerConfig', link: '/TBVehicleLockSystem/Configs/LoggerConfig.md' },
                  { text: 'PackVehicleConfig', link: '/TBVehicleLockSystem/Configs/PackVehicleConfig.md' },
                  { text: 'RaidVehicleConfig', link: '/TBVehicleLockSystem/Configs/RaidVehicleConfig.md' },
                  { text: 'ShortCircuitVehicleConfig', link: '/TBVehicleLockSystem/Configs/ShortCircuitVehicleConfig.md' },
                ]
              },
              {
                text: 'WarParty', link: '/TBWarParty/Readme.md', collapsed: true, items: [
                  {
                    text: 'Configs', collapsed: true, items: [
                      { text: 'Index', link: '/TBWarParty/Configs/Index.md' },
                      { text: 'ArenaBuildingConfig', link: '/TBWarParty/Configs/ArenaBuildingConfig.md' },
                      { text: 'ArenaMatchConfigs', link: '/TBWarParty/Configs/ArenaMatchConfigs.md' },
                      { text: 'BotConfig', link: '/TBWarParty/Configs/BotConfig.md' },
                      { text: 'GearSets', link: '/TBWarParty/Configs/GearSets.md' },
                      { text: 'LobbyEnterPoints', link: '/TBWarParty/Configs/LobbyEnterPoints.md' },
                      { text: 'Logger', link: '/TBWarParty/Configs/Logger.md' },
                      { text: 'MainConfig', link: '/TBWarParty/Configs/MainConfig.md' },
                    ]
                  },
                  {
                    text: 'Arenas', collapsed: true, items: [
                      { text: 'README', link: '/TBWarParty/Arenas/README.md' },
                      { text: 'Cherno', link: '/TBWarParty/Arenas/Cherno/Readme.md' },
                      { text: 'Colosseum', link: '/TBWarParty/Arenas/Colosseum/Readme.md' },
                      { text: 'Dust2', link: '/TBWarParty/Arenas/Dust2/Readme.md' },
                      { text: 'NWA', link: '/TBWarParty/Arenas/NWA/Readme.md' },
                      { text: 'Pump Station', link: '/TBWarParty/Arenas/Pump_Station/Readme.md' },
                      { text: 'PVP Arena CONSTRUCTION', link: '/TBWarParty/Arenas/PVP Arena CONSTRUCTION/Readme.md' },
                      { text: 'PVP Arena ROOFTOP', link: '/TBWarParty/Arenas/PVP Arena ROOFTOP/Readme.md' },
                      { text: 'PVP Ruined city', link: '/TBWarParty/Arenas/PVP Ruined city/Readme.md' },
                      { text: 'Smoking Island', link: '/TBWarParty/Arenas/Smoking_Island/Readme.md' },
                      { text: 'Village', link: '/TBWarParty/Arenas/Village/Readme.md' },
                      { text: 'warareanaPVPclose', link: '/TBWarParty/Arenas/warareanaPVPclose/Readme.md' },
                      { text: 'wararenaPVPhangar', link: '/TBWarParty/Arenas/wararenaPVPhangar/Readme.md' },
                    ]
                  },
                  {
                    text: 'Tools', collapsed: true, items: [
                      { text: 'ArenaMover', link: '/TBWarParty/Tools/ArenaMover/Readme.md' },
                      { text: 'CConverter', link: '/TBWarParty/Tools/Converter/CConverter/Readme.md' },
                      { text: 'JSONConverter', link: '/TBWarParty/Tools/Converter/JSONConverter/Readme.md' },
                    ]
                  }
                ]
              },
              { text: 'ZombieEvents', link: '/TBZombieEvents/Readme.md' },
            ]
          },
          {
            text: 'General Guides', link: '/General/README.md', collapsed: false, items: [
              { text: 'How to discover Mod Conflicts', link: '/General/HowToDiscoverModConflicts.md' },
            ]
          }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/kGjN6gJy3m' },
      {
        icon:
        {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-icon lucide-shopping-cart"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>'
        },
        link: 'https://www.themodbase.com'
      }
    ],
    footer: {
      copyright: 'Copyright © 2025 by the Buster',
    }
  }
})


