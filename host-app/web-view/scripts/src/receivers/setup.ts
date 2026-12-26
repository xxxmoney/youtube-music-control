import {
	type ReceivedMessage,
	ReceivedMessageType,
} from "../../../messaging/message";
import { playNext, togglePlay } from "./playback.receiver";

export function setupReceivers() {
	document.addEventListener("message", (event: Event) => {
		try {
			const data = (event as MessageEvent).data;
			if (!data) {
				console.warn(
					`Received message with no data from event: '${JSON.stringify(event)}'`,
				);
				return;
			}

			const message = JSON.parse(data) as ReceivedMessage;

			console.log(`Message: '${message.type}'`);

			switch (message.type) {
				case ReceivedMessageType.TogglePlay: {
					togglePlay();
					break;
				}
				case ReceivedMessageType.PlayNext:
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
