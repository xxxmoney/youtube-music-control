import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import YouTubeMusic from "./components/YouTubeMusic";
import { startHttpServer, stopHttpServer } from "./server";

export default function App() {
	useEffect(() => {
		startHttpServer().then().catch(console.error); // Dont wait for it

		// Cleanup
		return () => {
			stopHttpServer().then().catch(console.error); // Dont wait for it
		};
	}, []);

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
