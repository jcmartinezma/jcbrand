import { useId } from "react";
import { Badge } from "../Badge";
import "./SystemCard.css";

/**
 * @typedef {"neutral" | "info" | "success" | "danger"} SystemCardBadgeTone
 * @typedef {"subtle" | "solid"} SystemCardBadgeAppearance
 *
 * @typedef {object} SystemCardProps
 * @property {string} [title]
 * @property {string} [eyebrow]
 * @property {import("react").ReactNode} [eyebrowIcon]
 * @property {string} [image]
 * @property {string} [imageAlt]
 * @property {import("react").ReactNode} [media]
 * @property {import("react").ReactNode} [mediaActions]
 * @property {string} [badge]
 * @property {SystemCardBadgeTone} [badgeTone]
 * @property {SystemCardBadgeAppearance} [badgeAppearance]
 * @property {string} [version]
 * @property {string} [timestamp]
 * @property {import("react").ReactNode} [meta]
 * @property {import("react").ReactNode} [actions]
 * @property {import("react").ReactNode} [children]
 * @property {string} [accent] CSS color for the left accent rail (omit or empty for none)
 * @property {string} [href]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {boolean} [external]
 * @property {import("react").MouseEventHandler<HTMLElement>} [onClick]
 * @property {string} [className]
 * @property {string} [aria-label]
 */

/**
 * System library card. Static by default; pass `href` or `onClick` to make it clickable.
 * Optional `accent` draws a color rail on the leading edge.
 * Nested controls (`mediaActions`, `actions`) stay interactive above the hit target.
 *
 * @param {SystemCardProps} props
 */
export function SystemCard({
	title = "",
	eyebrow = "",
	eyebrowIcon,
	image = "",
	imageAlt = "",
	media,
	mediaActions,
	badge = "",
	badgeTone = "neutral",
	badgeAppearance = "subtle",
	version = "",
	timestamp = "",
	meta,
	actions,
	children,
	accent = "",
	href,
	target,
	rel,
	external = false,
	onClick,
	className,
	"aria-label": ariaLabel,
}) {
	const titleId = useId();
	const isLink = Boolean(href);
	const isButton = !isLink && typeof onClick === "function";
	const isInteractive = isLink || isButton;
	const hasAccent = Boolean(accent);
	const resolvedTarget = target ?? (external && href ? "_blank" : undefined);
	const resolvedRel =
		rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);

	const classes = [
		"system-card",
		isInteractive && "system-card--interactive",
		hasAccent && "system-card--accent",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const hasMedia = Boolean(media || image || mediaActions);
	const hasEyebrow = Boolean(eyebrow || eyebrowIcon);
	const hasStatusMeta = Boolean(badge || version || timestamp);
	const hasMeta = hasStatusMeta || Boolean(meta);
	const hasBody = Boolean(hasEyebrow || title || hasMeta || actions || children);

	const mediaNode = hasMedia ? (
		<div className="system-card__media">
			{media
				? media
				: image
					? (
							<img
								className="system-card__image"
								src={image}
								alt={imageAlt}
							/>
						)
					: (
							<div className="system-card__image system-card__image--empty" aria-hidden="true" />
						)}
			{mediaActions ? (
				<div className="system-card__media-actions">{mediaActions}</div>
			) : null}
		</div>
	) : null;

	const metaNode = hasMeta ? (
		<div className="system-card__meta">
			{badge ? (
				<Badge
					label={badge}
					tone={badgeTone}
					appearance={badgeAppearance}
				/>
			) : null}
			{version ? <span className="system-card__meta-text">{version}</span> : null}
			{timestamp ? <span className="system-card__meta-text">{timestamp}</span> : null}
			{meta}
		</div>
	) : null;

	const bodyNode = hasBody ? (
		<div className="system-card__body">
			{(hasEyebrow || title || children) && (
				<div className="system-card__content">
					{hasEyebrow ? (
						<div className="system-card__eyebrow">
							{eyebrowIcon ? (
								<span className="system-card__eyebrow-icon" aria-hidden="true">
									{eyebrowIcon}
								</span>
							) : null}
							{eyebrow ? <span className="system-card__eyebrow-text">{eyebrow}</span> : null}
						</div>
					) : null}
					{title ? (
						<h3 id={titleId} className="system-card__title">
							{title}
						</h3>
					) : null}
					{children}
				</div>
			)}
			{(hasMeta || actions) && (
				<div className="system-card__footer">
					{metaNode}
					{actions ? <div className="system-card__actions">{actions}</div> : null}
				</div>
			)}
		</div>
	) : null;

	const hitLabel = ariaLabel || title || undefined;

	return (
		<article
			className={classes}
			aria-labelledby={title ? titleId : undefined}
			style={
				hasAccent
					? { "--system-card-accent": accent }
					: undefined
			}
		>
			{isLink ? (
				<a
					className="system-card__hit"
					href={href}
					target={resolvedTarget}
					rel={resolvedRel}
					aria-label={hitLabel}
					aria-labelledby={title && !ariaLabel ? titleId : undefined}
				/>
			) : null}
			{isButton ? (
				<button
					type="button"
					className="system-card__hit"
					aria-label={hitLabel}
					aria-labelledby={title && !ariaLabel ? titleId : undefined}
					onClick={onClick}
				/>
			) : null}
			{mediaNode}
			{bodyNode}
		</article>
	);
}
