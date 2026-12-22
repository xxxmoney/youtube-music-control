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
		log: (log) => consoleLog("log", log),
		debug: (log) => consoleLog("debug", log),
		info: (log) => consoleLog("info", log),
		warn: (log) => consoleLog("warn", log),
		error: (log) => consoleLog("error", log),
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

if (!window.webViewScriptInitialized) {
	setupLogging();
	setupCommunication();
}
window.webViewScriptInitialized = true;
 true;`