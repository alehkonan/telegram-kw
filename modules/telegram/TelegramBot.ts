import { info, warn } from "node:console";
import { setTimeout } from "node:timers/promises";
import type { TelegramApi } from "#modules/telegram/TelegramApi.ts";
import type { Message, Update } from "./types.ts";

export class TelegramBot {
	#api: TelegramApi;
	#lastUpdateId?: number;

	constructor(telegramApi: TelegramApi) {
		this.#api = telegramApi;
	}

	async ping() {
		try {
			const res = await this.#api.getMe();
			return res.ok;
		} catch {
			return false;
		}
	}

	async start() {
		info("Starting telegram client...");

		while (true) {
			const response = await this.#api.getUpdates({
				offset: this.#lastUpdateId && this.#lastUpdateId + 1,
			});

			if (response.ok) {
				this.#lastUpdateId = response.result.at(-1)?.update_id;
				Promise.all(
					response.result.map((update) => this.#handleUpdate(update)),
				);
			} else {
				warn(`Can not get updates. Reason: ${response.description}`);
			}
			await setTimeout(1000);
		}
	}

	async #handleUpdate(update: Update) {
		if (update.message) this.handleMessage(update.message);
	}

	async handleMessage(message: Message) {
		await this.#api.sendMessage({
			chat_id: message.chat.id,
			text: "Reply",
			reply_markup: {
				inline_keyboard: [[{ text: "First", callback_data: "data" }]],
			},
		});
	}
}
