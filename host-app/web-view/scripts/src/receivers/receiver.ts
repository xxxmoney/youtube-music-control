import { type AppToWebView, AppToWebViewType } from "../../../messaging/types";
import { playNext, togglePlay } from "./playback.receiver";

export function setupReceivers(): void {
	document.addEventListener("message", async (event: Event) => {
		try {
			const data = (event as MessageEvent).data;
			if (!data) {
				console.warn(
					`Received message with no data from event: '${JSON.stringify(event)}'`,
				);
				return;
			}

			const message = JSON.parse(data) as AppToWebView;

			console.log(`Message: '${message.type}'`);

			switch (message.type) {
				case AppToWebViewType.TogglePlay: {
					await togglePlay();
					break;
				}
				case AppToWebViewType.PlayNext:
					playNext();
					break;
				default:
					console.warn(`Unknown message type: '${message.type}'`);
			}
		} catch (error) {
			console.error(
				"Error handling message",
				error instanceof Error ? error.message : error,
			);
		}
	});
}
