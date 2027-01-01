import type { WebViewMessageEvent } from "react-native-webview";
import {
	type LogData,
	type PlaybackState,
	type WebViewToApp,
	WebViewToAppType,
} from "../types";
import { logMessage } from "./console.receiver";
import { updateState } from "./state.receiver";

export function handleWebViewMessage(event: WebViewMessageEvent): void {
	const messageString = event.nativeEvent.data as string;
	const message = JSON.parse(messageString) as WebViewToApp;

	// TODO: add zod validation

	switch (message.type) {
		case WebViewToAppType.Console:
			logMessage(message.data as LogData);
			break;
		case WebViewToAppType.StateUpdate:
			updateState(message.data as PlaybackState);
			break;
		default:
			console.warn(`Unknown message type: '${message.type}'`);
			break;
	}
}
