import { ReceivedMessageType } from "../../../messaging/message";
import { sendMessage } from "./sender";

export function setupLoggingSender() {
	function consoleLog(level: string, message: string | object) {
		sendMessage({
			type: ReceivedMessageType.Console,
			data: { level, message },
		});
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
