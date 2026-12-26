/**
 * Message that web view sends to the app
 */
export enum SentMessageType {
	Console = "console",
	// TODO
}
/**
 * Message that web view receives from the app
 */
export enum ReceivedMessageType {
	TogglePlay = "toggle-play",
	PlayNext = "play-next",
	// TODO
}
export type SentMessage = {
	type: SentMessageType;
	data?: object;
};
export type ReceivedMessage = {
	type: ReceivedMessageType;
	data?: object;
};

export interface LogData {
	level: string;
	message?: string | object;
}
