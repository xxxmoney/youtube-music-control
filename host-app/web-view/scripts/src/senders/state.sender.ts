import { type PlaybackState, WebViewToAppType } from "../../../messaging/types";
import { sendMessage } from "./sender";

export function setupStateSender(): void {
	// On song load (includes next song starting)
	document.addEventListener(
		"loadedmetadata",
		async (event) => {
			try {
				const maxRetryCount = 10;

				const video = event.currentTarget as HTMLVideoElement;

				// Wait until mediaSession is set
				let retryCount = 1;
				while (retryCount <= maxRetryCount && !navigator.mediaSession) {
					console.debug(
						`Media session is not set - waiting to be set, retry '${retryCount}/${maxRetryCount}'`,
					);

					await new Promise((resolve) => setTimeout(resolve, 500));
					retryCount++;
				}

				if (retryCount > maxRetryCount) {
					console.warn(
						`Media session was not set after '${maxRetryCount}' retries`,
					);
				}

				sendUpdateState({
					artist: navigator.mediaSession?.metadata?.artist,
					title: navigator.mediaSession?.metadata?.title,
					isPlaying: navigator.mediaSession?.playbackState === "playing",
					time: video.currentTime,
					coverUrl: navigator.mediaSession?.metadata?.artwork?.[0]?.src,
					album: navigator.mediaSession?.metadata?.album,
				});
			} catch (error) {
				console.error(
					"Error sending state update 'loadedmetadata':",
					error instanceof Error ? error.message : error,
				);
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
				console.error(
					"Error sending state update 'timeupdate':",
					error instanceof Error ? error.message : error,
				);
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
				console.error(
					"Error sending state update 'seeked':",
					error instanceof Error ? error.message : error,
				);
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
				console.error(
					"Error sending state update 'play':",
					error instanceof Error ? error.message : error,
				);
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
				console.error(
					"Error sending state update 'pause':",
					error instanceof Error ? error.message : error,
				);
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
