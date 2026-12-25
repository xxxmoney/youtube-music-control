import { InputMessageType } from "../../../messaging/message";
import { playNext, togglePlay } from "./playback.receiver";

export function setupReceivers() {
	document.addEventListener("message", (event: Event) => {
		try {
			const data = (event as MessageEvent).data;
			if (!data) {
				console.warn("Received message with no data");
				return;
			}

			const message = JSON.parse(data);

			console.log(`Message: '${message.type}'`);

			switch (message.type) {
				case InputMessageType.TogglePlay: {
					togglePlay();
					break;
				}
				case InputMessageType.PlayNext:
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
