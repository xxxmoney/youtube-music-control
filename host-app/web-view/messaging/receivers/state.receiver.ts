import { playbackState } from "../../../state/playback.state";
import type { PlaybackState } from "../types";

export function updateState(stateUpdate: PlaybackState): void {
	// State update contains only updated props - so assign these to the playback state
	Object.assign(playbackState, stateUpdate);
}
