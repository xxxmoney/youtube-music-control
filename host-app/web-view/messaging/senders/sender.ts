import { webViewRef } from "../bridge";
import type { AppToWebView } from "../types";

export function postMessage(message: AppToWebView): void {
	if (webViewRef === null) {
		throw new Error("WebView reference is not set, cannot post message");
	}

	const messageString = JSON.stringify(message);
	webViewRef.postMessage(messageString);
}
