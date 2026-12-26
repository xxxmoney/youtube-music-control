import type { LogData } from "../types";

export function logMessage(logData: LogData): void {
	console.debug(
		`WebView Console [${logData.level}]: ${typeof logData.message === "string" ? logData.message : JSON.stringify(logData.message)}`,
	);
}
