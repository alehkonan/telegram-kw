import { log } from "node:console";
import { setTimeout } from "node:timers/promises";

export class TelegramClient {
  constructor() {}

  async start() {
    log("Server start...");

    while (true) {
      await setTimeout(1000);
      log("Handling events...");
    }
  }
}
