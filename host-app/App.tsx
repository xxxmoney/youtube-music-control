import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import WebView from "react-native-webview";

export default function App() {
	const webViewRef = useRef<WebView<unknown>>(null);

	function setupLogging() {
		webViewRef.current?.injectJavaScript(`
			function consoleLog(level, log) {
				window.ReactNativeWebView.postMessage(
					JSON.stringify({
						type: "console",
						data: { level: type, log: log },
					}),
				);
			}
			
			console = {
				log: (log) => consoleLog("log", log),
				debug: (log) => consoleLog("debug", log),
				info: (log) => consoleLog("info", log),
				warn: (log) => consoleLog("warn", log),
				error: (log) => consoleLog("error", log),
			};`);
	}

	function handleMessage(event: string) {
		console.log(event);
	}

	function scrollToBottom() {
		webViewRef.current?.injectJavaScript(`
			console.log("Hello from web view!");
		`);
	}

	useEffect(() => {
		setupLogging();
	}, [webViewRef]);

	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

			<WebView
				ref={webViewRef}
				style={styles.playback}
				source={{ uri: "https://music.youtube.com" }}
				onMessage={handleMessage}
			/>

			<Button
				title="Scroll to bottom"
				accessibilityLabel="Scroll to bottom of the YouTube Music page"
				onPress={scrollToBottom}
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
