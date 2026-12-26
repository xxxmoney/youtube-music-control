import type WebView from "react-native-webview";

export let webViewRef: WebView<unknown> | null = null;

export function setWebViewRef(ref: WebView<unknown> | null): void {
	webViewRef = ref;
}
