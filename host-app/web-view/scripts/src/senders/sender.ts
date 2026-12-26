import type { SentMessage } from "../../../messaging/message";

export function sendMessage(message: SentMessage): void {
	window.ReactNativeWebView.postMessage(JSON.stringify(message));
}
