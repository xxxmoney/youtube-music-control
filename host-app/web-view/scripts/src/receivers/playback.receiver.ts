export function togglePlay() {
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

	visibleButtons[0].click();
	console.debug(`Clicked Toggle Play Button`);
}

export function playNext() {
	throw new Error("Play Next functionality not implemented yet");
}
