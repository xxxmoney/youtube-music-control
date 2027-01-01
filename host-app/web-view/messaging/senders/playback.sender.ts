import { AppToWebViewType } from "../types";
import { postMessage } from "./sender";

export function togglePlay(): void {
	postMessage({ type: AppToWebViewType.TogglePlay }); // Sends to /web-view/scripts/src/receivers/playback.receiver.ts
}

export function playNext(): void {
	postMessage({ type: AppToWebViewType.PlayNext }); // Sends to /web-view/scripts/src/receivers/playback.receiver.ts
}
