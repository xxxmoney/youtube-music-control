import type { RefObject } from "react";
import type WebView from "react-native-webview";
import type { WebViewMessageEvent } from "react-native-webview";
import type { LogData } from "./log";
import {
	type InputMessage,
	InputMessageType,
	type OutputMessage,
	OutputMessageType,
} from "./message";

export interface MessageHandlerOptions {
	webViewRef: RefObject<WebView<unknown> | null>;

	handlers: {
		handleConsoleMessage: (logData: LogData) => void;
	};
}

export function useMessageHandler({
	webViewRef,
	handlers,
}: MessageHandlerOptions) {
	function playNext() {
		postMessage({ type: InputMessageType.PlayNext });
	}

	function postMessage(message: InputMessage) {
		const messageString = JSON.stringify(message);
		webViewRef.current?.postMessage(messageString);
	}
	function handleMessage(event: WebViewMessageEvent) {
		const messageString = event.nativeEvent.data as string;
		const message = JSON.parse(messageString) as OutputMessage;

		console.debug(`WebView Message: '${message}'`);

		switch (message.type) {
			case OutputMessageType.Console:
				// TODO: add zod validation
				handlers.handleConsoleMessage(message.data as LogData);
				break;
			default:
				console.warn(`Unknown message type: '${message.type}'`);
				break;
		}
	}

	return {
		handleMessage,
		actions: {
			playNext,
		},
	};
}
