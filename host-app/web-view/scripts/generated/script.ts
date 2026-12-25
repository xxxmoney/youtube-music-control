export const script = `// web-view/scripts/src/index.ts
function setupLogging() {
  function consoleLog(level, message) {
    window.ReactNativeWebView.postMessage(
      JSON.stringify({
        type: "console" /* Console */,
        // TODO: use enum
        data: { level, message }
      })
    );
  }
  console = {
    ...console,
    log: (log) => consoleLog("log", log),
    debug: (log) => consoleLog("debug", log),
    info: (log) => consoleLog("info", log),
    warn: (log) => consoleLog("warn", log),
    error: (log, error) => consoleLog("error", { log, error })
  };
}
function setupCommunication() {
  document.addEventListener("message", (event) => {
    try {
      const data = event.data;
      if (!data) {
        console.warn("Received message with no data");
        return;
      }
      const message = JSON.parse(data);
      switch (message.type) {
        case "toggle-play" /* TogglePlay */: {
          const button = document.getElementById("play-pause-button");
          if (button?.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
            contentVisibilityAuto: true
          })) {
            button.click();
            console.debug(\`Clicked Toggle Play Button\`);
          } else {
            throw new Error("Play/Pause button not visible");
          }
          console.log("Toggled Play");
          break;
        }
        case "play-next" /* PlayNext */:
          console.log("Play Next");
          break;
        default:
          console.warn(\`Unknown message type: '\${message.type}'\`);
      }
    } catch (error) {
      console.error(
        "Error handling message",
        error instanceof Error ? error.message : error
      );
    }
  });
}
if (!window.webViewScriptInitialized) {
  setupLogging();
  setupCommunication();
}
window.webViewScriptInitialized = true;
`;