import { AppToWebViewType } from "../types";
import { postMessage } from "./sender";

export function togglePlay(): void {
	postMessage({ type: AppToWebViewType.TogglePlay }); // Goes to /web-view/scripts/src/receivers/playback.receiver.ts
}

export function playNext(): void {
	postMessage({ type: AppToWebViewType.PlayNext }); // Goes to /web-view/scripts/src/receivers/playback.receiver.ts
}
