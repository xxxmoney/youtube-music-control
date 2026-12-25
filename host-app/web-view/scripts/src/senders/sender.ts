import type { OutputMessage } from "../../../messaging/message";

export function sendMessage(message: OutputMessage): void {
	window.ReactNativeWebView.postMessage(JSON.stringify(message));
}
