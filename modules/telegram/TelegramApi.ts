import type { TelegramApiClient } from "./TelegramApiClient.ts";
import type { GetUpdatesParams, Update } from "./types.ts";

export class TelegramApi {
	#apiClient: TelegramApiClient;

	constructor(apiClient: TelegramApiClient) {
		this.#apiClient = apiClient;
	}

	async getUpdates(params: GetUpdatesParams) {
		const response = await this.#apiClient.request("/getUpdates", params);
		const data = await this.#apiClient.parseJson<Update[]>(response);
		return data;
	}
}
