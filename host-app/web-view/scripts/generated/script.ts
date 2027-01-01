export const script = `"use strict";
(() => {
  // web-view/scripts/src/receivers/playback.receiver.ts
  var isTogglingPlay = false;
  async function togglePlay() {
    if (isTogglingPlay) {
      console.warn("Already toggling play, ignoring request");
      return;
    }
    isTogglingPlay = true;
    let visibleButton = null;
    try {
      visibleButton = getVisiblePlayPauseButton();
      visibleButton.hidden = true;
      await waitForPlayPauseButtonToggle(visibleButton);
      console.debug(\`Clicked Toggle Play/Pause Button\`);
    } finally {
      if (visibleButton !== null) {
        visibleButton.hidden = false;
      }
      isTogglingPlay = false;
    }
  }
  function playNext() {
    throw new Error("Play Next functionality not implemented yet");
  }
  async function waitForPlayPauseButtonToggle(visibleButton) {
    const maxRetryCount = 10;
    const previousState = visibleButton.getAttribute("aria-label");
    let retryCount = 1;
    while (retryCount <= maxRetryCount) {
      visibleButton.click();
      await new Promise((resolve) => setTimeout(resolve, 500));
      const currentState = visibleButton.getAttribute("aria-label");
      if (previousState !== currentState) {
        console.debug(
          \`Play state changed from "\${previousState}" to "\${currentState}"\`
        );
        break;
      }
      console.debug(
        \`Play state did not change from '\${previousState}' after clicking, retry '\${retryCount}/\${maxRetryCount}'\`
      );
      retryCount++;
    }
    if (retryCount > maxRetryCount) {
      console.warn(
        \`Play state did not change from '\${previousState}' after '\${maxRetryCount}' retries\`
      );
    }
  }
  function getVisiblePlayPauseButton() {
    const buttons = document.querySelectorAll(
      "#play-pause-button button, #play-pause-button-mweb button"
    );
    if (buttons.length === 0) {
      throw new Error("Play/Pause button not found");
    }
    const visibleButtons = Array.from(buttons).filter(
      (button) => button.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true
      })
    );
    if (visibleButtons.length === 0) {
      throw new Error("Play/Pause is not visible");
    }
    if (visibleButtons.length > 1) {
      console.warn("Too many visible Play/Pause buttons found, using first");
    }
    return visibleButtons[0];
  }

  // web-view/scripts/src/receivers/receiver.ts
  function setupReceivers() {
    document.addEventListener("message", async (event) => {
      try {
        const data = event.data;
        if (!data) {
          console.warn(
            \`Received message with no data from event: '\${JSON.stringify(event)}'\`
          );
          return;
        }
        const message = JSON.parse(data);
        console.log(\`Message: '\${message.type}'\`);
        switch (message.type) {
          case "toggle-play" /* TogglePlay */: {
            await togglePlay();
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
    console = {
      ...console,
      log: (log) => consoleLog("log", log),
      debug: (log) => consoleLog("debug", log),
      info: (log) => consoleLog("info", log),
      warn: (log) => consoleLog("warn", log),
      error: (log, error) => consoleLog("error", { log, error })
    };
  }
  function consoleLog(level, message) {
    sendMessage({
      type: "console" /* Console */,
      data: { level, message }
    });
  }

  // state/playback.state.ts
  var playbackState = {
    artist: void 0,
    title: void 0,
    isPlaying: false,
    time: 0,
    coverUrl: void 0,
    album: void 0
  };

  // web-view/scripts/src/senders/state.sender.ts
  function setupStateSender() {
    document.addEventListener(
      "loadedmetadata",
      () => {
        Object.assign(playbackState, getPlaybackState());
      },
      true
    );
    document.addEventListener(
      "timeupdate",
      (event) => {
        playbackState.time = event.target.currentTime;
      },
      true
    );
    document.addEventListener(
      "seeked",
      (event) => {
        playbackState.time = event.target.currentTime;
      },
      true
    );
    document.addEventListener(
      "play",
      () => {
        playbackState.isPlaying = true;
      },
      true
    );
    document.addEventListener(
      "pause",
      () => {
        playbackState.isPlaying = false;
      },
      true
    );
  }
  function getPlaybackState() {
    return {
      artist: navigator.mediaSession.metadata?.artist,
      title: navigator.mediaSession.metadata?.title,
      isPlaying: navigator.mediaSession.playbackState === "playing",
      time: document.querySelector("video")?.currentTime ?? 0,
      coverUrl: navigator.mediaSession.metadata?.artwork?.[0]?.src,
      album: navigator.mediaSession.metadata?.album
    };
  }

  // web-view/scripts/src/index.ts
  if (!window.webViewScriptInitialized) {
    setupLoggingSender();
    setupStateSender();
    setupReceivers();
  }
  window.webViewScriptInitialized = true;
})();
 true;`;