export enum OutputMessageType {
	Console = "console",
	// TODO
}

export enum InputMessageType {
	TogglePlay = "toggle-play",
	PlayNext = "play-next",
	// TODO
}

export type OutputMessage = {
	type: OutputMessageType;
	data?: object;
};

export type InputMessage = {
	type: InputMessageType;
	data?: object;
};
