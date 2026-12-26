import type { LogData } from "../types";

export function logMessage(logData: LogData) {
	console.debug(
		`WebView Console [${logData.level}]: ${typeof logData.message === "string" ? logData.message : JSON.stringify(logData.message)}`,
	);
}
