import { AppToWebViewType } from "../types";
import { postMessage } from "./sender";

export function togglePlay(): void {
	postMessage({ type: AppToWebViewType.TogglePlay });
}

export function playNext(): void {
	postMessage({ type: AppToWebViewType.PlayNext });
}
