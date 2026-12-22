export type RawMessage = {
	type: string;
	data: string;
};

export enum MessageType {
	CONSOLE = "console",
	DATA = "data",
}

export type Message<T extends object> = {
	type: MessageType;
	data: T;
};
