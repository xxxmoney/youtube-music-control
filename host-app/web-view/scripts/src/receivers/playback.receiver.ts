export function togglePlay() {
	const button = document.getElementById("play-pause-button");

	if (!button) {
		throw new Error("Play/Pause button not found");
	}

	const isButtonFullyVisible = button.checkVisibility({
		opacityProperty: true,
		visibilityProperty: true,
		contentVisibilityAuto: true,
	});

	if (!isButtonFullyVisible) {
		throw new Error("Play/Pause button not visible");
	}

	button.click();
	console.debug(`Clicked Toggle Play Button`);
}

export function playNext() {
	throw new Error("Play Next functionality not implemented yet");
}
