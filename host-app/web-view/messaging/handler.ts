import type WebView from "react-native-webview";
import type { Message } from "./types";

export class MessageHandler {
	private readonly webView: WebView<unknown>;

	constructor(webView: WebView<unknown>) {
		this.webView = webView;
	}

	public sendMessage(message: Message): void {}
}
