import type { WebViewMessageEvent } from "react-native-webview";
import { type LogData, type WebViewToApp, WebViewToAppType } from "../types";
import { logMessage } from "./console.receiver";

export function handleWebViewMessage(event: WebViewMessageEvent): void {
	const messageString = event.nativeEvent.data as string;
	const message = JSON.parse(messageString) as WebViewToApp;

	// TODO: add zod validation

	switch (message.type) {
		case WebViewToAppType.Console:
			logMessage(message.data as LogData);
			break;
		default:
			console.warn(`Unknown message type: '${message.type}'`);
			break;
	}
}
