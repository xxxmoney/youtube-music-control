import type { ReceivedMessage } from "../../../messaging/message";

export function sendMessage(message: ReceivedMessage): void {
	window.ReactNativeWebView.postMessage(JSON.stringify(message));
}
