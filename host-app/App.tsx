import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import WebView, { type WebViewMessageEvent } from "react-native-webview";
import { script as initializeScript } from "./web-view/web-view-scripts/generated/initialize";

export default function App() {
	const webViewRef = useRef<WebView<unknown>>(null); // TODO

	function handleMessage(event: WebViewMessageEvent) {
		console.debug(`WebView Event: ${event}`);
	}

	function playNext() {
		// TODO: test post message
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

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

			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexGrow: 1,

		paddingInline: 20,
		paddingBlock: 50,
		gap: 20,

		backgroundColor: "#fff",
	},

	playback: {
		flexGrow: 1,
	},

	title: {
		textAlign: "center",

		fontSize: 24,

		fontWeight: "bold",
	},
});
