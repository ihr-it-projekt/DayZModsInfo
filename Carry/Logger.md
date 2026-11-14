# Bodybag opening logs

The server creates `Logger.json` in TBCarry's mod configuration directory on startup. Logging is disabled by default, following the cardealer logging configuration pattern.

```json
{
    "version": "1",
    "logOpenBodybagCSV": false,
    "logOpenBodybagDiscord": false,
    "discordOpenBodybagWebhookURL": ""
}
```

Enable either output independently. Discord logging also needs a webhook URL. Apply changes with the reload-config action on a bodybag or a dead player, or restart the server. The action requires the TBLib administrator `CARRY` permission and reloads both the general Carry configuration and the logger configuration.

Each completed unpack logs the opener's name and Steam ID, the saved bodybag owner's name, the bag's world coordinates, and the opening time in UTC. Bags without a saved owner name show `Unknown`. The owner name remains available after server restarts. Cancelled unpack actions do not produce opening logs.

CSV files use TBLib's TBCarry log directory, grouped by the opener's Steam ID, with the filename `open_bodybag_log` and the global TBLib log rotation setting. Discord messages use the title `Open Bodybag`.
