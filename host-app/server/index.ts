import * as Network from "expo-network";
import { HttpServer } from "react-native-nitro-http-server";
import { togglePlay } from "../web-view/messaging/senders/playback.sender";

const server = new HttpServer();

export async function startHttpServer(): Promise<void> {
	const actualPort = await server.start(
		8080,
		async (request) => {
			console.log(`Received request [${request.method}]: '${request.path}'`);

			if (
				request.path === "/" ||
				request.path === "/health" ||
				request.path === "/status"
			) {
				return {
					statusCode: 200,
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({
						message: "Server is alive >]",
					}),
				};
			} else if (request.path === "/toggle-play") {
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
			} else {
				throw new Error(`Unknown path: '${request.path}'`);
			}
		},
		{
			host: "0.0.0.0", // Expose to LAN
		},
	);

	console.log(
		`Server running at http://${await Network.getIpAddressAsync()}:${actualPort}`,
	);
}

export async function stopHttpServer(): Promise<void> {
	await server.stop();
}
