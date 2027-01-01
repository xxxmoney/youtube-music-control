import type { RequestHandler } from "react-native-nitro-http-server";
import { playbackState } from "../state/playback.state";
import { togglePlay } from "../web-view/messaging/senders/playback.sender";

export const requestHandlers = new Map<string, RequestHandler>([
	// STATIC
	[
		formatPath("/", "GET"),
		() => {
			// TODO: Serve client app
			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					message: "TODO: Serve client app",
				}),
			};
		},
	],
	[
		formatPath("/favicon.ico", "GET"),
		() => {
			return {
				statusCode: 200,
				headers: {
					"Content-Type": "image/svg+xml",
				},
				body: '<svg xmlns="http://www.w3.org/2000/svg"><text y="32" font-size="32">🎵</text></svg>',
			};
		},
	],
	[
		formatPath("/status", "GET"),
		() => {
			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					message: "Server is alive >]",
				}),
			};
		},
	],

	// ACTIONS
	[
		formatPath("/action/toggle-play", "POST"),
		() => {
			const isPlaying = !playbackState.isPlaying; // TODO: for now optimistic, maybe later should wait to toggle play
			togglePlay();

			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					isPlaying: isPlaying,
				}),
			};
		},
	],

	// STATE
	[
		formatPath("/state", "GET"),
		() => {
			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(playbackState),
			};
		},
	],
]);

export function formatPath(path: string, method: string): string {
	return `${path.toLowerCase()}:${method.toUpperCase()}`;
}
