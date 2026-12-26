import { webViewRef } from "../bridge";
import type { ReceivedMessage } from "../types";

export function postMessage(message: ReceivedMessage) {
	const messageString = JSON.stringify(message);
	webViewRef?.postMessage(messageString);
}
