/**
 * Message that web view sends to the app
 */
export enum WebViewToAppType {
	Console = "console",
	// TODO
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
