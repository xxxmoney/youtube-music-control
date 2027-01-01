import { type PlaybackState, WebViewToAppType } from "../../../messaging/types";
import { sendMessage } from "./sender";

export function setupStateSender(): void {
	// On song load (includes next song starting)
	document.addEventListener(
		"loadedmetadata",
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

	// On song playing
	document.addEventListener(
		"timeupdate",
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

	// On changing time position
	document.addEventListener(
		"seeked",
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

	// On song start to play (includes next song starting)
	document.addEventListener(
		"play",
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
	// On song pause
	document.addEventListener(
		"pause",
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
