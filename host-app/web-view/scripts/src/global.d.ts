// biome-ignore lint/correctness/noUnusedVariables: Specify type using this global
interface Window {
	// TODO: maybe get type specifically for this
	ReactNativeWebView: {
		postMessage: (message: string) => void;
	};
	webViewScriptInitialized: boolean;
}
