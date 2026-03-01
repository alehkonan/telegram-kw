import type { ResponseData } from "./types.ts";

export class TelegramApiClient {
	#apiUrl = "https://api.telegram.org";
	#token: string;

	constructor(botToken: string) {
		this.#token = botToken;
	}

	get baseUrl() {
		return `${this.#apiUrl}/bot${this.#token}`;
	}

	async request<Params extends object>(
		endpoint: `/${string}`,
		params?: Params,
	) {
		const response = await fetch(`${this.baseUrl}${endpoint}`, {
			method: "POST",
			headers: {
				"content-type": "application/json",
			},
			body: JSON.stringify(params),
		});
		if (!response.ok) throw new Error("Response error");
		return response;
	}

	async parseResponse<Result>(response: Response) {
		try {
			const data = await response.json();
			return data as ResponseData<Result>;
		} catch (cause) {
			throw new Error("JSON parsing error", { cause });
		}
	}
}
