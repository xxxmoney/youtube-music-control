import { setupReceivers } from "./receivers/setup";
import { setupLoggingSender } from "./senders/logging.sender";

if (!window.webViewScriptInitialized) {
	setupLoggingSender();
	setupReceivers();
}
window.webViewScriptInitialized = true;
