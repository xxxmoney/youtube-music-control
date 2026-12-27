let isTogglingPlay = false;

export async function togglePlay() {
	if (isTogglingPlay) {
		console.warn("Already toggling play, ignoring request");
		return;
	}

	isTogglingPlay = true;

	let visibleButton: HTMLButtonElement | null = null;
	try {
		visibleButton = getVisiblePlayPauseButton();
		visibleButton.hidden = true;

		await waitForPlayPauseButtonToggle(visibleButton);

		console.debug(`Clicked Toggle Play/Pause Button`);
	} finally {
		if (visibleButton !== null) {
			visibleButton.hidden = false;
		}

		isTogglingPlay = false;
	}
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

		// TODO: add loading animation start

		await new Promise((resolve) => setTimeout(resolve, 500));

		const currentState = visibleButton.getAttribute("aria-label");

		if (previousState !== currentState) {
			// TODO: add loading animation stop

			console.debug(
				`Play state changed from "${previousState}" to "${currentState}"`,
			);
			break;
		}

		console.debug(
			`Play state did not change from '${previousState}' after clicking, retry ${retryCount}/${maxRetryCount}`,
		);

		retryCount++;
	}

	if (retryCount > maxRetryCount) {
		console.warn(
			`Play state did not change from '${previousState}' after '${maxRetryCount}' retries`,
		);
	}
}

export function getVisiblePlayPauseButton(): HTMLButtonElement {
	const buttons: NodeListOf<HTMLElement> = document.querySelectorAll(
		"#play-pause-button button, #play-pause-button-mweb button",
	);

	if (buttons.length === 0) {
		throw new Error("Play/Pause button not found");
	}

	const visibleButtons = Array.from(buttons).filter((button) =>
		button.checkVisibility({
			opacityProperty: true,
			visibilityProperty: true,
		}),
	);

	if (visibleButtons.length === 0) {
		throw new Error("Play/Pause is not visible");
	}
	if (visibleButtons.length > 1) {
		console.warn("Too many visible Play/Pause buttons found, using first");
	}

	return visibleButtons[0] as HTMLButtonElement;
}
