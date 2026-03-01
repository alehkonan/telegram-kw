import { getEnv } from "#config/env.ts";
import { TelegramApi } from "#modules/telegram/TelegramApi.ts";
import { TelegramApiClient } from "#modules/telegram/TelegramApiClient.ts";
import { TelegramBot } from "#modules/telegram/TelegramBot.ts";

const apiClient = new TelegramApiClient(getEnv("TG_BOT_TOKEN"));
export const telegramBot = new TelegramBot(new TelegramApi(apiClient));

const ok = await telegramBot.ping();
if (!ok) process.exit(1);

telegramBot.start();
