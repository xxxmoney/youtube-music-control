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
		error: (log, error) => consoleLog("error", { log, error }),
	};
}

function setupCommunication() {
	document.addEventListener("message", (event) => {
		try {
			const message = JSON.parse(event.data);

			switch (message.type) {
				case "toggle-play": {
					const button = document.getElementById("play-pause-button");
					if (
						button?.checkVisibility({
							opacityProperty: true,
							visibilityProperty: true,
							contentVisibilityAuto: true,
						})
					) {
						button.click();
						console.debug(\`Clicked Toggle Play Button\`);
					} else {
						throw new Error("Play/Pause button not visible");
					}

					console.log("Toggled Play");

					break;
				}
				case "play-next":
					// Handle play next event
					console.log("Play Next");
					break;
				default:
					console.warn(\`Unknown message type: '\${message.type}'\`);
			}
		} catch (error) {
			console.error("Error handling message", error.message);
		}
	});
}

if (!window.webViewScriptInitialized) {
	setupLogging();
	setupCommunication();
}
window.webViewScriptInitialized = true;
 true;`