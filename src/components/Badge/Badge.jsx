import "./Badge.css";

/**
 * @typedef {"neutral" | "info" | "success" | "danger"} BadgeTone
 * @typedef {"subtle" | "solid"} BadgeAppearance
 * @typedef {"small" | "medium"} BadgeSize
 *
 * @typedef {object} BadgeProps
 * @property {BadgeTone} [tone]
 * @property {BadgeAppearance} [appearance]
 * @property {BadgeSize} [size]
 * @property {string} label
 * @property {string} [className]
 */

/**
 * Compact status or category label. Not interactive.
 *
 * @param {BadgeProps} props
 */
export function Badge({
	tone = "neutral",
	appearance = "subtle",
	size = "medium",
	label,
	className,
}) {
	const classes = [
		"badge",
		`badge--${tone}`,
		`badge--${appearance}`,
		`badge--${size}`,
		className,
	]
		.filter(Boolean)
		.join(" ");

	return <span className={classes}>{label}</span>;
}
