export const script = `"use strict";
(() => {
  // web-view/scripts/src/helpers.ts
  function getFirstVisibleElement(selector) {
    const buttons = document.querySelectorAll(selector);
    if (buttons.length === 0) {
      throw new Error(\`Element with selector '\${selector}' not found\`);
    }
    const visibleButtons = Array.from(buttons).filter(
      (button) => button.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true
      })
    );
    if (visibleButtons.length === 0) {
      throw new Error(\`Element with selector '\${selector}' is not visible\`);
    }
    if (visibleButtons.length > 1) {
      console.warn(
        \`Too many visible elements with selector '\${selector}' found, using first\`
      );
    }
    return visibleButtons[0];
  }

  // web-view/scripts/src/receivers/playback.receiver.ts
  var isTogglingPlay = false;
  async function togglePlay() {
    if (isTogglingPlay) {
      console.warn("Already toggling play, ignoring request");
      return false;
    }
    isTogglingPlay = true;
    let visibleButton = null;
    try {
      visibleButton = getFirstVisibleElement(
        "#play-pause-button button, #play-pause-button-mweb button"
      );
      visibleButton.hidden = true;
      await waitForPlayPauseButtonToggle(visibleButton);
      console.debug(\`Clicked Play/Pause button\`);
    } finally {
      if (visibleButton !== null) {
        visibleButton.hidden = false;
      }
      isTogglingPlay = false;
    }
    return true;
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

  // web-view/scripts/src/senders/state.sender.ts
  function setupStateSender() {
    document.addEventListener(
      "loadedmetadata",
      async (event) => {
        try {
          const video = event.target;
          if (navigator.mediaSession?.metadata) {
            sendUpdateState({
              artist: navigator.mediaSession.metadata.artist,
              title: navigator.mediaSession.metadata.title,
              isPlaying: navigator.mediaSession.playbackState === "playing",
              time: video.currentTime,
              duration: video.duration,
              coverUrl: navigator.mediaSession.metadata.artwork?.[0]?.src,
              album: navigator.mediaSession.metadata.album
            });
            return;
          }
          const thumbnail = document.querySelector("img.thumbnail")?.getAttribute("src");
          if (!thumbnail) {
            throw new Error("Thumbnail not found");
          }
          const title = getFirstVisibleElement(
            ".content-info-wrapper yt-formatted-string[role='heading']"
          ).getAttribute("title");
          if (!title) {
            throw new Error("Title not found");
          }
          const subtitle = getFirstVisibleElement(
            ".content-info-wrapper yt-formatted-string:not([role='heading']), .subtitle > yt-formatted-string:not([role='heading'])"
          ).getAttribute("title");
          if (!subtitle) {
            throw new Error("Subtitle not found");
          }
          sendUpdateState({
            artist: subtitle,
            title,
            isPlaying: !video.paused,
            time: video.currentTime,
            duration: video.duration,
            coverUrl: thumbnail,
            album: void 0
          });
        } catch (error) {
          console.error(
            "Error sending state update 'loadedmetadata':",
            error instanceof Error ? error.message : error
          );
        }
      },
      true
    );
    document.addEventListener(
      "timeupdate",
      (event) => {
        try {
          const video = event.target;
          sendUpdateState({
            time: video.currentTime
          });
        } catch (error) {
          console.error(
            "Error sending state update 'timeupdate':",
            error instanceof Error ? error.message : error
          );
        }
      },
      true
    );
    document.addEventListener(
      "seeked",
      (event) => {
        try {
          const video = event.target;
          sendUpdateState({
            time: video.currentTime
          });
        } catch (error) {
          console.error(
            "Error sending state update 'seeked':",
            error instanceof Error ? error.message : error
          );
        }
      },
      true
    );
    document.addEventListener(
      "play",
      () => {
        try {
          sendUpdateState({
            isPlaying: true
          });
        } catch (error) {
          console.error(
            "Error sending state update 'play':",
            error instanceof Error ? error.message : error
          );
        }
      },
      true
    );
    document.addEventListener(
      "pause",
      () => {
        try {
          sendUpdateState({
            isPlaying: false
          });
        } catch (error) {
          console.error(
            "Error sending state update 'pause':",
            error instanceof Error ? error.message : error
          );
        }
      },
      true
    );
  }
  function sendUpdateState(stateUpdate) {
    sendMessage({
      type: "state-update" /* StateUpdate */,
      data: stateUpdate
    });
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