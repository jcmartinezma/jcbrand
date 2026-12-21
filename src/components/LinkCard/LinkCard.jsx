import "./LinkCard.css";

/**
 * @typedef {object} LinkCardProps
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [image]
 * @property {string} [imageAlt]
 * @property {boolean} [imageOnly]
 * @property {string} [href]
 * @property {boolean} [external]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {string} [className]
 * @property {import("react").MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>} [onClick]
 */

/**
 * @param {LinkCardProps} props
 */
export function LinkCard({
	title = "",
	description = "",
	image = "",
	imageAlt = "",
	imageOnly = false,
	href,
	external = true,
	target,
	rel,
	className,
	onClick,
}) {
	const classes = [
		"link-card",
		imageOnly && "link-card--image-only",
		className,
	]
		.filter(Boolean)
		.join(" ");
	const resolvedTarget = target ?? (external && href ? "_blank" : undefined);
	const resolvedRel =
		rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);
	const accessibleLabel = imageAlt || title || undefined;

	const content = (
		<>
			{image ? (
				<img
					className="link-card__image"
					src={image}
					alt={imageOnly ? "" : imageAlt}
					width={128}
					height={128}
				/>
			) : null}
			{!imageOnly ? (
				<span className="link-card__data">
					<span className="link-card__title-row">
						{title ? <span className="link-card__title">{title}</span> : null}
						{external ? (
							<span className="link-card__external" aria-hidden="true" />
						) : null}
					</span>
					{description ? (
						<span className="link-card__description">{description}</span>
					) : null}
				</span>
			) : null}
		</>
	);

	if (href) {
		return (
			<a
				href={href}
				className={classes}
				target={resolvedTarget}
				rel={resolvedRel}
				aria-label={imageOnly ? accessibleLabel : undefined}
				onClick={onClick}
			>
				{content}
			</a>
		);
	}

	return (
		<button
			type="button"
			className={classes}
			aria-label={imageOnly ? accessibleLabel : undefined}
			onClick={onClick}
		>
			{content}
		</button>
	);
}
