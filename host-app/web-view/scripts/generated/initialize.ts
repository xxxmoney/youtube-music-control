export const script = `function setupLogging() {
	function consoleLog(level, log) {
		window.ReactNativeWebView.postMessage(
			JSON.stringify({
				type: "console",
				data: { level: level, log: log },
			}),
		);
	}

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
		const message = event.data;
		console.log(message);

		// TODO: handle message from outside
	}
}

setupLogging();
setupCommunication();
 true;`