import { StyleSheet } from "react-native";
import WebView from "react-native-webview";
import { setWebViewRef } from "../web-view/messaging/bridge";
import { handleWebViewMessage } from "../web-view/messaging/receivers/receiver";
import { script } from "../web-view/scripts/generated/script";

export default function YouTubeMusic() {
	return (
		<WebView
			ref={setWebViewRef}
			style={styles.playback}
			source={{ uri: "https://music.youtube.com" }}
			injectedJavaScript={script}
			onMessage={handleWebViewMessage}
			mediaPlaybackRequiresUserAction={false}
		/>
	);
}

const styles = StyleSheet.create({
	playback: {
		flexGrow: 1,
	},
});
