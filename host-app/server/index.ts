import * as Network from "expo-network";
import { HttpServer } from "react-native-nitro-http-server";

const server = new HttpServer();

export async function startHttpServer(): Promise<void> {
	const actualPort = await server.start(
		8080,
		async (request) => {
			console.log(`Received request [${request.method}]: '${request.path}'`);

			return {
				statusCode: 200,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					message: "Server is alive >]",
					path: request.path,
				}),
			};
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
