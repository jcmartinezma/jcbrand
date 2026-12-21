import "./LinkRow.css";

/**
 * @typedef {"small" | "medium"} LinkRowSize
 *
 * @typedef {object} LinkRowProps
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [tag]
 * @property {LinkRowSize} [size]
 * @property {string} [href]
 * @property {boolean} [external]
 * @property {string} [icon]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {string} [className]
 * @property {import("react").MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>} [onClick]
 */

/**
 * @param {LinkRowProps} props
 */
export function LinkRow({
	title = "",
	description = "",
	tag = "",
	size = "medium",
	href,
	external = true,
	icon = "/icons/social/icon-github.svg",
	target,
	rel,
	className,
	onClick,
}) {
	const classes = ["link-row", `link-row--${size}`, className]
		.filter(Boolean)
		.join(" ");
	const iconStyle = { "--link-row-icon": `url(${icon})` };
	const resolvedTarget = target ?? (external && href ? "_blank" : undefined);
	const resolvedRel =
		rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);

	const content = (
		<>
			<span className="link-row__icon" style={iconStyle} aria-hidden="true" />
			<span className="link-row__data">
				<span className="link-row__title-row">
					<span className="link-row__title">{title}</span>
					{tag ? <span className="link-row__tag">{tag}</span> : null}
					{external ? (
						<span className="link-row__external" aria-hidden="true" />
					) : null}
				</span>
				{description ? (
					<span className="link-row__description">{description}</span>
				) : null}
			</span>
		</>
	);

	if (href) {
		return (
			<a
				href={href}
				className={classes}
				target={resolvedTarget}
				rel={resolvedRel}
				onClick={onClick}
			>
				{content}
			</a>
		);
	}

	return (
		<button type="button" className={classes} onClick={onClick}>
			{content}
		</button>
	);
}
