import { type PlaybackState, WebViewToAppType } from "../../../messaging/types";
import { getFirstVisibleElement } from "../helpers";
import { sendMessage } from "./sender";

export function setupStateSender(): void {
	// On song load (includes next song starting)
	document.addEventListener(
		"loadedmetadata",
		async (event) => {
			try {
				// Wait a bit to ensure elements are loaded
				await new Promise((resolve) => setTimeout(resolve, 500));

				const video = event.target as HTMLVideoElement;

				if (navigator.mediaSession?.metadata) {
					sendUpdateState({
						artist: navigator.mediaSession.metadata.artist,
						title: navigator.mediaSession.metadata.title,
						isPlaying: navigator.mediaSession.playbackState === "playing",
						time: video.currentTime,
						coverUrl: navigator.mediaSession.metadata.artwork?.[0]?.src,
						album: navigator.mediaSession.metadata.album,
					});

					return;
				}

				const thumbnail = document
					.querySelector("img.thumbnail")
					?.getAttribute("src"); // Thumbnail can be hidden
				if (!thumbnail) {
					throw new Error("Thumbnail not found");
				}

				const title = getFirstVisibleElement(
					".content-info-wrapper yt-formatted-string[role='heading']",
				).getAttribute("title");
				if (!title) {
					throw new Error("Title not found");
				}

				const subtitle = getFirstVisibleElement(
					".content-info-wrapper yt-formatted-string:not([role='heading']), .subtitle > yt-formatted-string:not([role='heading'])",
				).getAttribute("title");
				if (!subtitle) {
					throw new Error("Subtitle not found");
				}

				sendUpdateState({
					artist: subtitle,
					title: title,
					isPlaying: !video.paused,
					time: video.currentTime,
					coverUrl: thumbnail,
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
