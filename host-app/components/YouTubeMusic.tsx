import { useRef } from "react";
import { Button, StyleSheet } from "react-native";
import WebView, { type WebViewMessageEvent } from "react-native-webview";
import type { LogData } from "../web-view/messaging/types";
import {
	type ReceivedMessage,
	ReceivedMessageType,
	type SentMessage,
	SentMessageType,
} from "../web-view/messaging/types";
import { script } from "../web-view/scripts/generated/script";

export default function YouTubeMusic() {
	const webViewRef = useRef<WebView<unknown>>(null);

	function togglePlay() {
		postMessage({ type: ReceivedMessageType.TogglePlay });
	}

	function playNext() {
		postMessage({ type: ReceivedMessageType.PlayNext });
	}

	function handleConsoleMessage(logData: LogData) {
		console.debug(
			`WebView Console [${logData.level}]: ${typeof logData.message === "string" ? logData.message : JSON.stringify(logData.message)}`,
		);
	}

	function postMessage(message: ReceivedMessage) {
		const messageString = JSON.stringify(message);
		webViewRef.current?.postMessage(messageString);
	}
	function handleMessage(event: WebViewMessageEvent) {
		const messageString = event.nativeEvent.data as string;
		const message = JSON.parse(messageString) as SentMessage;

		switch (message.type) {
			case SentMessageType.Console:
				// TODO: add zod validation
				handleConsoleMessage(message.data as LogData);
				break;
			default:
				console.warn(`Unknown message type: '${message.type}'`);
				break;
		}
	}

	return (
		<>
			<WebView
				ref={webViewRef}
				style={styles.playback}
				source={{ uri: "https://music.youtube.com" }}
				injectedJavaScript={script}
				onMessage={handleMessage}
			/>

			<Button
				title="Toggle Play"
				accessibilityLabel="Toggle play/pause on the YouTube Music page"
				onPress={togglePlay}
			/>
		</>
	);
}

const styles = StyleSheet.create({
	playback: {
		flexGrow: 1,
	},
});
