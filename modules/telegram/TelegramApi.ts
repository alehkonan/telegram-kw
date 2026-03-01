import type { TelegramApiClient } from "./TelegramApiClient.ts";
import type { GetUpdatesParams, Update, User } from "./types.ts";

export class TelegramApi {
	#apiClient: TelegramApiClient;

	constructor(apiClient: TelegramApiClient) {
		this.#apiClient = apiClient;
	}

	/**
	 * A simple method for testing bot's authentication token
	 * @returns basic information about the bot in form of a User object
	 */
	async getMe() {
		const response = await this.#apiClient.request("/getMe");
		const data = await this.#apiClient.parseJson<User>(response);
		return data;
	}

	async getUpdates(params: GetUpdatesParams) {
		const response = await this.#apiClient.request("/getUpdates", params);
		const data = await this.#apiClient.parseJson<Update[]>(response);
		return data;
	}
}
