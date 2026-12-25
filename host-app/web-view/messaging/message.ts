export enum ReceivedMessageType {
	Console = "console",
	// TODO
}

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
