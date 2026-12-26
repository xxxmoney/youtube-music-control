import type { SentMessage } from "../../../messaging/types";

export function sendMessage(message: SentMessage): void {
	window.ReactNativeWebView.postMessage(JSON.stringify(message));
}
