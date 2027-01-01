import { WebViewToAppType } from "../../../messaging/types";
import { sendMessage } from "./sender";

export function setupLoggingSender(): void {
	function consoleLog(level: string, message: string | object) {
		sendMessage({
			type: WebViewToAppType.Console,
			data: { level, message },
		}); // Sends to /web-view/messaging/receivers/console.receiver.ts
	}

	// biome-ignore lint/suspicious/noGlobalAssign: Redirect logging
	console = {
		...console,
		log: (log) => consoleLog("log", log),
		debug: (log) => consoleLog("debug", log),
		info: (log) => consoleLog("info", log),
		warn: (log) => consoleLog("warn", log),
		error: (log, error) => consoleLog("error", { log, error }),
	};
}
