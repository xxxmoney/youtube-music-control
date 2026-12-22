// TODO: prolly move this whole to ts

// TODO: make availible to the main app
const messageTypes = ["console"];

function consoleLog(type, log) {
	window.ReactNativeWebView.postMessage(
		JSON.stringify({
			type: messageTypes.console,
			data: { type: type, log: log },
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
