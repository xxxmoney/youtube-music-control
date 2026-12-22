export const script = `function setupLogging() {
	function consoleLog(level, message) {
		window.ReactNativeWebView.postMessage(
			JSON.stringify({
				type: "console",
				data: { level: level, message: message },
			}),
		);
	}

	// biome-ignore lint/suspicious/noGlobalAssign: Redirect logging
	console = {
		log: (log) => consoleLog("log", log?.toString()),
		debug: (log) => consoleLog("debug", log?.toString()),
		info: (log) => consoleLog("info", log?.toString()),
		warn: (log) => consoleLog("warn", log?.toString()),
		error: (log) => consoleLog("error", log?.toString()),
	};
}

function setupCommunication() {
	document.addEventListener("message", (event) => {
		try {
			const message = JSON.parse(event.data);

			switch (message.type) {
				case "play-next":
					// Handle play next event
					console.log("Play Next");
					break;
				default:
					console.warn(\`Unknown message type: '\${message.type}'\`);
			}
		} catch (error) {
			console.error("Error handling message:", error);
		}
	});
}

setupLogging();
setupCommunication();
 true;`