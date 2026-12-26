import { AppToWebViewType } from "../types";
import { postMessage } from "./sender";

export function togglePlay() {
	postMessage({ type: AppToWebViewType.TogglePlay });
}

export function playNext() {
	postMessage({ type: AppToWebViewType.PlayNext });
}
