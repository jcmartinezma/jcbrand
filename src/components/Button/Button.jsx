import "./Button.css";

/**
 * @typedef {"primary" | "secondary" | "ghost" | "danger"} ButtonRole
 * @typedef {"medium" | "small"} ButtonSize
 * @typedef {"button" | "submit" | "reset"} ButtonType
 *
 * @typedef {object} ButtonProps
 * @property {ButtonRole} [role]
 * @property {ButtonSize} [size]
 * @property {string} [label]
 * @property {string} [href]
 * @property {boolean} [iconOnly]
 * @property {boolean} [leadingIcon]
 * @property {string} [icon]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {ButtonType} [type]
 * @property {boolean} [disabled]
 * @property {string} [className]
 * @property {string} [aria-label]
 * @property {import("react").MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>} [onClick]
 */

/**
 * @param {ButtonProps} props
 */
export function Button({
	role = "primary",
	size = "medium",
	label = "",
	href,
	iconOnly = false,
	leadingIcon = false,
	icon = "/icons/icon-arrow-right.svg",
	target,
	rel,
	type = "button",
	disabled = false,
	className,
	"aria-label": ariaLabel,
	onClick,
}) {
	const isGhost = role === "ghost";
	const isIconOnly = iconOnly || isGhost;
	const showLeading = !isIconOnly && leadingIcon;
	const showLabel = !isIconOnly;
	const classes = [
		"btn",
		`btn--${role}`,
		`btn--${size}`,
		isIconOnly && "btn--icon-only",
		disabled && "btn--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");
	const accessibleLabel = ariaLabel || label;
	const iconStyle = { "--btn-icon": `url(${icon})` };

	const content = (
		<>
			{showLeading && (
				<span className="btn__icon" style={iconStyle} aria-hidden="true" />
			)}
			{showLabel && <span className="btn__label">{label}</span>}
			{isIconOnly && (
				<span className="btn__icon" style={iconStyle} aria-hidden="true" />
			)}
		</>
	);

	if (href) {
		return (
			<a
				href={disabled ? undefined : href}
				className={classes}
				target={target}
				rel={rel}
				aria-label={isIconOnly ? accessibleLabel : undefined}
				aria-disabled={disabled ? true : undefined}
				tabIndex={disabled ? -1 : undefined}
				onClick={disabled ? undefined : onClick}
			>
				{content}
			</a>
		);
	}

	return (
		<button
			type={type}
			className={classes}
			disabled={disabled}
			aria-label={isIconOnly ? accessibleLabel : undefined}
			onClick={onClick}
		>
			{content}
		</button>
	);
}
