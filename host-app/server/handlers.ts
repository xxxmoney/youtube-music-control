import type { RequestHandler } from "react-native-nitro-http-server";
import { togglePlay } from "../web-view/messaging/senders/playback.sender";

export const requestHandlers = new Map<string, RequestHandler>([
	[
		formatPath("/", "GET"),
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
	[
		formatPath("/toggle-play", "POST"),
		() => {
			togglePlay();

			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					message: "Toggled playback",
				}),
			};
		},
	],
]);

export function formatPath(path: string, method: string): string {
	return `${path.toLowerCase()}:${method.toUpperCase()}`;
}
