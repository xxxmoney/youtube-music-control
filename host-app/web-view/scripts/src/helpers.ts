export function getFirstVisibleElement<T extends HTMLElement>(
	selector: string,
): T {
	const buttons: NodeListOf<HTMLElement> = document.querySelectorAll(selector);

	if (buttons.length === 0) {
		throw new Error(`Element with selector '${selector}' not found`);
	}

	const visibleButtons = Array.from(buttons).filter((button) =>
		button.checkVisibility({
			opacityProperty: true,
			visibilityProperty: true,
		}),
	);

	if (visibleButtons.length === 0) {
		throw new Error(`Element with selector '${selector}' is not visible`);
	}
	if (visibleButtons.length > 1) {
		console.warn(
			`Too many visible elements with selector '${selector}' found, using first`,
		);
	}

	return visibleButtons[0] as T;
}
