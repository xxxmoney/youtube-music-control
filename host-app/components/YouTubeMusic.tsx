import { Button, StyleSheet } from "react-native";
import WebView from "react-native-webview";
import { setWebViewRef } from "../web-view/messaging/bridge";
import { handleWebViewMessage } from "../web-view/messaging/receivers/receiver";
import { togglePlay } from "../web-view/messaging/senders/playback.sender";
import { script } from "../web-view/scripts/generated/script";

export default function YouTubeMusic() {
	return (
		<>
			<WebView
				ref={setWebViewRef}
				style={styles.playback}
				source={{ uri: "https://music.youtube.com" }}
				injectedJavaScript={script}
				onMessage={handleWebViewMessage}
				mediaPlaybackRequiresUserAction={false}
			/>

			<Button
				title="Toggle Play"
				accessibilityLabel="Toggle play/pause on the YouTube Music page"
				onPress={togglePlay}
			/>
		</>
	);
}

const styles = StyleSheet.create({
	playback: {
		flexGrow: 1,
	},
});
