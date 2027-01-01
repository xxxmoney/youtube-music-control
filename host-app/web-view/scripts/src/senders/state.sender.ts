import { type PlaybackState, WebViewToAppType } from "../../../messaging/types";
import { sendMessage } from "./sender";

export function setupStateSender(): void {
	document.addEventListener(
		"loadedmetadata", // On song load (includes next song starting)
		(event) => {
			try {
				const video = event.currentTarget as HTMLVideoElement;

				sendUpdateState({
					artist: navigator.mediaSession.metadata?.artist,
					title: navigator.mediaSession.metadata?.title,
					isPlaying: navigator.mediaSession.playbackState === "playing",
					time: video.currentTime,
					coverUrl: navigator.mediaSession.metadata?.artwork?.[0]?.src,
					album: navigator.mediaSession.metadata?.album,
				});
			} catch (error) {
				console.error("Error sending state update 'loadedmetadata':", error);
			}
		},
		true,
	);

	document.addEventListener(
		"timeupdate", // On song playing
		(event) => {
			try {
				const video = event.currentTarget as HTMLVideoElement;

				sendUpdateState({
					time: video.currentTime,
				});
			} catch (error) {
				console.error("Error sending state update 'timeupdate':", error);
			}
		},
		true,
	);

	document.addEventListener(
		"seeked", // On changing time position
		(event) => {
			try {
				const video = event.currentTarget as HTMLVideoElement;

				sendUpdateState({
					time: video.currentTime,
				});
			} catch (error) {
				console.error("Error sending state update 'seeked':", error);
			}
		},
		true,
	);

	document.addEventListener(
		"play", // On song start to play (includes next song starting)
		() => {
			try {
				sendUpdateState({
					isPlaying: true,
				});
			} catch (error) {
				console.error("Error sending state update 'play':", error);
			}
		},
		true,
	);
	document.addEventListener(
		"pause", // On song pause
		() => {
			try {
				sendUpdateState({
					isPlaying: false,
				});
			} catch (error) {
				console.error("Error sending state update 'pause':", error);
			}
		},
		true,
	);
}

function sendUpdateState(stateUpdate: PlaybackState): void {
	sendMessage({
		type: WebViewToAppType.StateUpdate,
		data: stateUpdate,
	});
}
