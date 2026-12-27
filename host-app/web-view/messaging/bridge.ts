import type WebView from "react-native-webview";

export let webViewRef: WebView<unknown> | null = null;

export function setWebViewRef(ref: WebView<unknown> | null): void {
	if (ref === undefined) {
		throw new Error("WebView reference cannot be undefined");
	}

	webViewRef = ref;
}
