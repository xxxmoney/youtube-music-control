import { getFirstVisibleElement } from "../helpers";

let isTogglingPlay = false;

export async function togglePlay(): Promise<boolean> {
	if (isTogglingPlay) {
		console.warn("Already toggling play, ignoring request");
		return false;
	}

	isTogglingPlay = true;

	let visibleButton: HTMLButtonElement | null = null;
	try {
		visibleButton = getFirstVisibleElement<HTMLButtonElement>(
			"#play-pause-button button, #play-pause-button-mweb button",
		);
		visibleButton.hidden = true;

		await waitForPlayPauseButtonToggle(visibleButton);

		console.debug(`Clicked Play/Pause button`);
	} finally {
		if (visibleButton !== null) {
			visibleButton.hidden = false;
		}

		isTogglingPlay = false;
	}

	return true;
}

export function playNext() {
	throw new Error("Play Next functionality not implemented yet");
}

async function waitForPlayPauseButtonToggle(
	visibleButton: HTMLButtonElement,
): Promise<void> {
	const maxRetryCount = 10;

	// Click until the state has changed
	const previousState = visibleButton.getAttribute("aria-label");

	let retryCount = 1;
	while (retryCount <= maxRetryCount) {
		visibleButton.click();

		await new Promise((resolve) => setTimeout(resolve, 500));

		const currentState = visibleButton.getAttribute("aria-label");

		if (previousState !== currentState) {
			console.debug(
				`Play state changed from "${previousState}" to "${currentState}"`,
			);
			break;
		}

		console.debug(
			`Play state did not change from '${previousState}' after clicking, retry '${retryCount}/${maxRetryCount}'`,
		);

		retryCount++;
	}

	if (retryCount > maxRetryCount) {
		console.warn(
			`Play state did not change from '${previousState}' after '${maxRetryCount}' retries`,
		);
	}
}
