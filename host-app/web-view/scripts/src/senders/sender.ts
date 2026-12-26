import type { WebViewToApp } from "../../../messaging/types";

export function sendMessage(message: WebViewToApp): void {
	window.ReactNativeWebView.postMessage(JSON.stringify(message));
}
