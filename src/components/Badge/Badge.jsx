import "./Badge.css";

/**
 * @typedef {"neutral" | "brand" | "success" | "error" | "info"} BadgeStatus
 *
 * @typedef {object} BadgeProps
 * @property {BadgeStatus} [status]
 * @property {string} label
 * @property {boolean} [leadingIcon]
 * @property {string} [icon]
 * @property {string} [className]
 */

/**
 * Compact status label. Not interactive.
 *
 * @param {BadgeProps} props
 */
export function Badge({
	status = "neutral",
	label,
	leadingIcon = false,
	icon = "/icons/icon-check.svg",
	className,
}) {
	const classes = ["badge", `badge--${status}`, className]
		.filter(Boolean)
		.join(" ");

	return (
		<span className={classes}>
			{leadingIcon ? (
				<span
					className="badge__icon"
					style={{ "--badge-icon-src": `url(${icon})` }}
					aria-hidden="true"
				/>
			) : null}
			{label}
		</span>
	);
}
