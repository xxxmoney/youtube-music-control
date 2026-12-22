import { StatusBar } from "expo-status-bar";
import { useRef } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import WebView from "react-native-webview";

export default function App() {
	const webViewRef = useRef<WebView<unknown>>(null);

	function scrollToBottom() {
		webViewRef.current?.reload();

		// webViewRef.current?.injectJavaScript(
		// 	"window.scrollTo(0, document.body.scrollHeight); true;",
		// );
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

			<WebView
				ref={webViewRef}
				style={styles.playback}
				source={{ uri: "https://music.youtube.com" }}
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
