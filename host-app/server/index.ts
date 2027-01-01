import * as Network from "expo-network";
import { HttpServer } from "react-native-nitro-http-server";
import { formatPath, requestHandlers } from "./handlers";

const server = new HttpServer();

export async function startHttpServer(): Promise<void> {
	const actualPort = await server.start(
		8080,
		(request) => {
			console.log(`Received request [${request.method}]: '${request.path}'`);

			const handler = requestHandlers.get(
				formatPath(request.path, request.method),
			);

			if (!handler) {
				throw new Error(`No handler found for path: '${request.path}'`);
			}

			return handler(request);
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
