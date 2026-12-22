import { useRef } from "react";
import { Button, StyleSheet } from "react-native";
import WebView from "react-native-webview";
import type { LogData } from "../web-view/messaging/log";
import { useMessageHandler } from "../web-view/messaging/message.hook";
import { script as initializeScript } from "../web-view/scripts/generated/initialize";

export default function YouTubeMusic() {
	const webViewRef = useRef<WebView<unknown>>(null);
	const {
		handleMessage,
		actions: { playNext },
	} = useMessageHandler({
		webViewRef,
		handlers: { handleConsoleMessage },
	});

	function handleConsoleMessage(logData: LogData) {
		console.debug(`WebView Console [${logData.level}]: ${logData.message}`);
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
