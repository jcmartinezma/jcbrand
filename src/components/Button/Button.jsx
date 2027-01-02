import "./Button.css";

/**
 * @typedef {"brand" | "primary" | "secondary" | "tertiary" | "danger"} ButtonRole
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
 * @property {string} [aria-haspopup]
 * @property {boolean} [aria-expanded]
 * @property {string} [aria-controls]
 * @property {string} [id]
 * @property {import("react").MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>} [onClick]
 */

/**
 * @param {ButtonProps} props
 */
export function Button({
	role = "brand",
	size = "medium",
	label = "",
	href,
	iconOnly = false,
	leadingIcon = false,
	icon = "/icons/icon-arrow-left.svg",
	target,
	rel,
	type = "button",
	disabled = false,
	className,
	"aria-label": ariaLabel,
	"aria-haspopup": ariaHasPopup,
	"aria-expanded": ariaExpanded,
	"aria-controls": ariaControls,
	id,
	onClick,
}) {
	const showLeading = !iconOnly && leadingIcon;
	const classes = [
		"btn",
		`btn--${role}`,
		`btn--${size}`,
		iconOnly && "btn--icon-only",
		disabled && "btn--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");
	const accessibleLabel = ariaLabel || label;
	const iconStyle = { "--btn-icon-src": `url(${icon})` };

	const content = (
		<>
			{showLeading && (
				<span className="btn__icon" style={iconStyle} aria-hidden="true" />
			)}
			{!iconOnly && <span className="btn__label">{label}</span>}
			{iconOnly && (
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
				id={id}
				aria-label={iconOnly ? accessibleLabel : undefined}
				aria-haspopup={ariaHasPopup}
				aria-expanded={ariaExpanded}
				aria-controls={ariaControls}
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
			id={id}
			aria-label={iconOnly ? accessibleLabel : undefined}
			aria-haspopup={ariaHasPopup}
			aria-expanded={ariaExpanded}
			aria-controls={ariaControls}
			onClick={onClick}
		>
			{content}
		</button>
	);
}
