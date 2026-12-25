/**
 * Received message from POV of the app (so web-view sends this)
 */
export enum ReceivedMessageType {
	Console = "console",
	// TODO
}

/**
 * Sent message from POV of the app (so web-view receives this)
 */
export enum SentMessageType {
	TogglePlay = "toggle-play",
	PlayNext = "play-next",
	// TODO
}

export type ReceivedMessage = {
	type: ReceivedMessageType;
	data?: object;
};

export type SentMessage = {
	type: SentMessageType;
	data?: object;
};
