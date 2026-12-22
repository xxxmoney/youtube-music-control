import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import WebView from "react-native-webview";

export default function App() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

			<WebView
				style={styles.playback}
				source={{ uri: "https://music.youtube.com" }}
			/>

			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexGrow: 1,

		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
		paddingInline: 20,
		paddingBlock: 50,
		gap: 20,
	},

	playback: {
		flexGrow: 1,
		minWidth: "100%",
	},

	title: {
		fontSize: 24,
		fontWeight: "bold",
	},
});
