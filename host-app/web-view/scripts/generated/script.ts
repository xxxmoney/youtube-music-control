export const script = `"use strict";
(() => {
  // web-view/scripts/src/receivers/playback.receiver.ts
  function togglePlay() {
    const button = document.getElementById("play-pause-button");
    if (!button) {
      throw new Error("Play/Pause button not found");
    }
    const isButtonFullyVisible = button.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
      contentVisibilityAuto: true
    });
    if (!isButtonFullyVisible) {
      throw new Error("Play/Pause button not visible");
    }
    button.click();
    console.debug(\`Clicked Toggle Play Button\`);
  }
  function playNext() {
    throw new Error("Play Next functionality not implemented yet");
  }

  // web-view/scripts/src/receivers/setup.ts
  function setupReceivers() {
    document.addEventListener("message", (event) => {
      try {
        const data = event.data;
        if (!data) {
          console.warn("Received message with no data");
          return;
        }
        const message = JSON.parse(data);
        console.log(\`Message: '\${message.type}'\`);
        switch (message.type) {
          case "toggle-play" /* TogglePlay */: {
            togglePlay();
            break;
          }
          case "play-next" /* PlayNext */:
            playNext();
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

  // web-view/scripts/src/senders/sender.ts
  function sendMessage(message) {
    window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }

  // web-view/scripts/src/senders/logging.sender.ts
  function setupLoggingSender() {
    function consoleLog(level, message) {
      sendMessage({
        type: "console" /* Console */,
        data: { level, message }
      });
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

  // web-view/scripts/src/index.ts
  if (!window.webViewScriptInitialized) {
    setupLoggingSender();
    setupReceivers();
  }
  window.webViewScriptInitialized = true;
})();
 true;`;