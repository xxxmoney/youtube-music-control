import { webViewRef } from "../bridge";
import type { AppToWebView } from "../types";

export function postMessage(message: AppToWebView) {
	const messageString = JSON.stringify(message);
	webViewRef?.postMessage(messageString);
}
