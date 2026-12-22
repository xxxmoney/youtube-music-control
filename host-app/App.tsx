import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import YouTubeMusic from "./components/YouTubeMusic";

export default function App() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

			<YouTubeMusic />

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

	title: {
		textAlign: "center",

		fontSize: 24,

		fontWeight: "bold",
	},
});
