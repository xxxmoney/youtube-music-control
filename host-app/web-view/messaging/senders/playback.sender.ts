import { ReceivedMessageType } from "../types";
import { postMessage } from "./sender";

export function togglePlay() {
	postMessage({ type: ReceivedMessageType.TogglePlay });
}

export function playNext() {
	postMessage({ type: ReceivedMessageType.PlayNext });
}
