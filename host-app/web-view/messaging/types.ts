// TODO: maybe move up level to /web-view ?

/**
 * Message that web view sends to the app
 */
export enum WebViewToAppType {
	Console = "console",
	StateUpdate = "state-update",
}
/**
 * Message that web view receives from the app
 */
export enum AppToWebViewType {
	TogglePlay = "toggle-play",
	PlayNext = "play-next",
	// TODO
}
export type WebViewToApp = {
	type: WebViewToAppType;
	data?: object;
};
export type AppToWebView = {
	type: AppToWebViewType;
	data?: object;
};

export interface LogData {
	level: string;
	message?: string | object;
}

export interface PlaybackState {
	artist?: string;
	title?: string;
	isPlaying?: boolean;
	time?: number;
	duration?: number;
	coverUrl?: string;
	album?: string;
}
