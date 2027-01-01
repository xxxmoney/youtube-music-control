import { type PlaybackState, WebViewToAppType } from "../../../messaging/types";
import { sendMessage } from "./sender";

export function setupStateSender(): void {
	// On song load (includes next song starting)
	document.addEventListener(
		"loadedmetadata",
		async (event) => {
			try {
				const video = event.target as HTMLVideoElement;

				if (navigator.mediaSession) {
					sendUpdateState({
						artist: navigator.mediaSession?.metadata?.artist,
						title: navigator.mediaSession?.metadata?.title,
						isPlaying: navigator.mediaSession?.playbackState === "playing",
						time: video.currentTime,
						coverUrl: navigator.mediaSession?.metadata?.artwork?.[0]?.src,
						album: navigator.mediaSession?.metadata?.album,
					});

					return;
				}

				const middleControls = document.querySelector(
					'ytmusic-player-bar[slot="player-bar"] .middle-controls',
				);
				if (!middleControls) {
					throw new Error("Middle controls not found");
				}

				const thumbnail = middleControls.querySelector(
					".thumbnail-image-wrapper img",
				);
				if (!thumbnail) {
					throw new Error("Thumbnail not found");
				}

				const title = middleControls?.querySelector(
					".content-info-wrapper yt-formatted-string[role='heading']",
				);
				if (!title) {
					throw new Error("Title not found");
				}

				const subtitle = middleControls?.querySelector(
					".content-info-wrapper .subtitle yt-formatted-string",
				);
				if (!subtitle) {
					throw new Error("Subtitle not found");
				}

				sendUpdateState({
					artist: subtitle.getAttribute("title") || undefined,
					title: title?.getAttribute("title") || undefined,
					isPlaying: undefined,
					time: video.currentTime,
					coverUrl: thumbnail.getAttribute("src") || undefined,
					album: undefined,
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
				const video = event.target as HTMLVideoElement;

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
				const video = event.target as HTMLVideoElement;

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
