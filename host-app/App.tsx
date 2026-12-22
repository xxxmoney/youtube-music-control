import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>YouTube Music Control</Text>

			<ScrollView style={styles.playback}>
				{/* TODO: put web view here */}
			</ScrollView>

			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
		paddingInline: 20,
		paddingBlock: 50,
		gap: 20,
	},

	playback: {
		flex: 1,
	},

	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 20,
	},
});
