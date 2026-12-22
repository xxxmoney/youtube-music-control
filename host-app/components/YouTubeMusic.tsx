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

	function handleConsoleMessage(logData: LogData) {
		console.debug(`WebView Console [${logData.level}]: ${logData.message}`);
	}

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
				title="Next"
				accessibilityLabel="Play next song on the YouTube Music page"
				onPress={playNext}
			/>
		</>
	);
}

const styles = StyleSheet.create({
	playback: {
		flexGrow: 1,
	},
});
