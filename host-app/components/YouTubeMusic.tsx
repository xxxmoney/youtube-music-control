import { useRef } from "react";
import { Button, StyleSheet } from "react-native";
import WebView, { type WebViewMessageEvent } from "react-native-webview";
import type { LogData } from "../web-view/messaging/log";
import {
	type InputMessage,
	InputMessageType,
	type OutputMessage,
	OutputMessageType,
} from "../web-view/messaging/message";
import { script as initializeScript } from "../web-view/scripts/generated/initialize";

export default function YouTubeMusic() {
	const webViewRef = useRef<WebView<unknown>>(null);

	function togglePlay() {
		postMessage({ type: InputMessageType.TogglePlay });
	}

	function playNext() {
		postMessage({ type: InputMessageType.PlayNext });
	}

	function handleConsoleMessage(logData: LogData) {
		console.debug(
			`WebView Console [${logData.level}]: ${typeof logData.message === "string" ? logData.message : JSON.stringify(logData.message)}`,
		);
	}

	function postMessage(message: InputMessage) {
		const messageString = JSON.stringify(message);
		webViewRef.current?.postMessage(messageString);
	}
	function handleMessage(event: WebViewMessageEvent) {
		const messageString = event.nativeEvent.data as string;
		const message = JSON.parse(messageString) as OutputMessage;

		switch (message.type) {
			case OutputMessageType.Console:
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
				injectedJavaScript={initializeScript}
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
