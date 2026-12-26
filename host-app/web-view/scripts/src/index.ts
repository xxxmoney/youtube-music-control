import { setupReceivers } from "./receivers/receiver";
import { setupLoggingSender } from "./senders/logging.sender";

if (!window.webViewScriptInitialized) {
	setupLoggingSender();
	setupReceivers();
}
window.webViewScriptInitialized = true;
