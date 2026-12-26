import type { WebViewMessageEvent } from "react-native-webview";
import { type LogData, type SentMessage, SentMessageType } from "../types";
import { logMessage } from "./console.receiver";

export function handleSentMessage(event: WebViewMessageEvent) {
	const messageString = event.nativeEvent.data as string;
	const message = JSON.parse(messageString) as SentMessage;

	// TODO: add zod validation

	switch (message.type) {
		case SentMessageType.Console:
			logMessage(message.data as LogData);
			break;
		default:
			console.warn(`Unknown message type: '${message.type}'`);
			break;
	}
}
