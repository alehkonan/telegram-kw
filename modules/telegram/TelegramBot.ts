import { info, log } from "node:console";
import { setTimeout } from "node:timers/promises";
import type { TelegramApi } from "#modules/telegram/TelegramApi.ts";

export class TelegramBot {
	#api: TelegramApi;
	#lastUpdateId?: number;

	constructor(telegramApi: TelegramApi) {
		this.#api = telegramApi;
	}

	async start() {
		info("Starting telegram client...");

		while (true) {
			const { result } = await this.#api.getUpdates({
				offset: this.#lastUpdateId && this.#lastUpdateId + 1,
			});
			this.#lastUpdateId = result?.at(-1)?.update_id;
			log(JSON.stringify(result));
			await setTimeout(1000);
		}
	}
}
