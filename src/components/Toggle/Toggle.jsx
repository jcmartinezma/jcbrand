import "./Toggle.css";

/**
 * @typedef {"icon" | "outlined"} ToggleAppearance
 *
 * @typedef {object} ToggleProps
 * @property {boolean} [pressed]
 * @property {(pressed: boolean) => void} [onPressedChange]
 * @property {ToggleAppearance} [appearance]
 * @property {string} [label]
 * @property {string} [icon] Outline icon. Pressed uses the `-fill` pair (`icon-star.svg` → `icon-star-fill.svg`). Every toggle icon needs a fill asset.
 * @property {string} [iconFill] Optional pressed icon override. Defaults to `icon` with `-fill` before the extension.
 * @property {boolean} [disabled]
 * @property {string} [className]
 * @property {string} [aria-label]
 * @property {import("react").MouseEventHandler<HTMLButtonElement>} [onClick]
 */

/**
 * @param {string} icon
 */
function toFillIcon(icon) {
	return icon.replace(/(\.[^./]+)$/, "-fill$1");
}

/**
 * Pressable control for on/off states (e.g. favourite).
 * Idle uses the outline icon; pressed swaps to the fill pair.
 *
 * @param {ToggleProps} props
 */
export function Toggle({
	pressed = false,
	onPressedChange,
	appearance = "icon",
	label = "",
	icon = "/icons/icon-star.svg",
	iconFill,
	disabled = false,
	className,
	"aria-label": ariaLabel,
	onClick,
}) {
	const showLabel = appearance === "outlined" && Boolean(label);
	const activeIcon = pressed ? (iconFill ?? toFillIcon(icon)) : icon;
	const classes = [
		"toggle",
		`toggle--${appearance}`,
		pressed && "toggle--pressed",
		disabled && "toggle--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<button
			type="button"
			className={classes}
			aria-pressed={pressed}
			aria-label={ariaLabel || label || undefined}
			disabled={disabled}
			onClick={(event) => {
				onClick?.(event);
				if (event.defaultPrevented || disabled) return;
				onPressedChange?.(!pressed);
			}}
		>
			<span
				className="toggle__icon"
				style={{ "--toggle-icon": `url(${activeIcon})` }}
				aria-hidden="true"
			/>
			{showLabel ? <span className="toggle__label">{label}</span> : null}
		</button>
	);
}
