import { setupReceivers } from "./receivers/receiver";
import { setupLoggingSender } from "./senders/logging.sender";
import { setupStateSender } from "./senders/state.sender";

if (!window.webViewScriptInitialized) {
	setupLoggingSender();
	setupStateSender();
	setupReceivers();
}
window.webViewScriptInitialized = true;
