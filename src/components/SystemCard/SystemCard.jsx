import { useId, useState } from "react";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Popover } from "../Popover";
import "../Button/Button.css";
import "./SystemCard.css";

/**
 * @typedef {"neutral" | "brand" | "success" | "error" | "info"} SystemCardBadgeStatus
 * @typedef {"palette" | "empty"} SystemCardPreview
 *
 * @typedef {object} SystemCardProps
 * @property {string} [title]
 * @property {string[]} [palette]
 * @property {SystemCardPreview} [preview]
 * @property {string} [typeSpecimen]
 * @property {string} [fonts]
 * @property {string} [emptyLabel]
 * @property {string} [badge]
 * @property {SystemCardBadgeStatus} [badgeStatus]
 * @property {string} [version]
 * @property {string} [timestamp]
 * @property {boolean} [favorite]
 * @property {boolean} [defaultFavorite]
 * @property {(favorite: boolean) => void} [onFavoriteChange]
 * @property {boolean} [showFavorite]
 * @property {boolean} [showMenu]
 * @property {boolean} [showStatus]
 * @property {boolean} [showVersion]
 * @property {boolean} [showDate]
 * @property {import("react").ReactNode} [menu]
 * @property {boolean} [menuDefaultOpen]
 * @property {boolean} [disabled]
 * @property {boolean} [loading]
 * @property {string} [href]
 * @property {string} [target]
 * @property {string} [rel]
 * @property {boolean} [external]
 * @property {import("react").MouseEventHandler<HTMLElement>} [onClick]
 * @property {string} [className]
 * @property {string} [aria-label]
 */

/**
 * Summary card for a design system. The whole card opens the system.
 * Favorite and the overflow menu stay interactive above the hit target.
 * The overflow menu opens a Popover.
 *
 * @param {SystemCardProps} props
 */
export function SystemCard({
	title = "",
	palette = [],
	preview,
	typeSpecimen = "",
	fonts = "",
	emptyLabel = "No colors yet",
	badge = "",
	badgeStatus = "neutral",
	version = "",
	timestamp = "",
	favorite: favoriteProp,
	defaultFavorite = false,
	onFavoriteChange,
	showFavorite = true,
	showMenu = true,
	showStatus = true,
	showVersion = true,
	showDate = true,
	menu,
	menuDefaultOpen = false,
	disabled = false,
	loading = false,
	href,
	target,
	rel,
	external = false,
	onClick,
	className,
	"aria-label": ariaLabel,
}) {
	const titleId = useId();
	const favoriteControlled = favoriteProp !== undefined;
	const [uncontrolledFavorite, setUncontrolledFavorite] = useState(defaultFavorite);
	const favorite = favoriteControlled ? Boolean(favoriteProp) : uncontrolledFavorite;
	const isLink = Boolean(href) && !disabled && !loading;
	const isButton = !isLink && typeof onClick === "function" && !disabled && !loading;
	const isInteractive = isLink || isButton;
	const resolvedTarget = target ?? (external && href ? "_blank" : undefined);
	const resolvedRel =
		rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);
	const resolvedPreview =
		preview ?? (palette.length > 0 ? "palette" : "empty");
	const showSpecimen = Boolean(typeSpecimen || fonts);
	const showBadge = showStatus && Boolean(badge);
	const showVersionText = showVersion && Boolean(version);
	const showDateText = showDate && Boolean(timestamp);
	const hasMeta = showBadge || showVersionText || showDateText;
	const hasActions = !loading && ((showFavorite) || (showMenu && Boolean(menu)));
	const hitLabel = ariaLabel || title || undefined;

	const classes = [
		"system-card",
		isInteractive && "system-card--interactive",
		disabled && "system-card--disabled",
		loading && "system-card--loading",
		className,
	]
		.filter(Boolean)
		.join(" ");

	/**
	 * @param {import("react").MouseEvent<HTMLButtonElement>} event
	 */
	const toggleFavorite = (event) => {
		event.preventDefault();
		event.stopPropagation();
		if (disabled || loading) return;
		const next = !favorite;
		if (!favoriteControlled) setUncontrolledFavorite(next);
		onFavoriteChange?.(next);
	};

	const previewNode = loading ? (
		<div className="system-card__preview" aria-hidden="true">
			<div className="system-card__skeleton system-card__skeleton--palette" />
			<div className="system-card__skeleton-type">
				<div className="system-card__skeleton system-card__skeleton--specimen" />
				<div className="system-card__skeleton system-card__skeleton--fonts" />
			</div>
		</div>
	) : (
		<div className="system-card__preview">
			{resolvedPreview === "empty" ? (
				<div className="system-card__palette system-card__palette--empty">
					<span className="system-card__empty">{emptyLabel}</span>
				</div>
			) : (
				<div className="system-card__palette" aria-hidden="true">
					{palette.map((color, index) => (
						<span
							key={`${color}-${index}`}
							className="system-card__swatch"
							style={{ background: color }}
						/>
					))}
				</div>
			)}
			{showSpecimen ? (
				<div className="system-card__specimen">
					{typeSpecimen ? (
						<span className="system-card__specimen-mark">{typeSpecimen}</span>
					) : null}
					{fonts ? <span className="system-card__fonts">{fonts}</span> : null}
				</div>
			) : null}
		</div>
	);

	const identityNode = loading ? (
		<div className="system-card__identity" aria-hidden="true">
			<div className="system-card__header">
				<div className="system-card__skeleton system-card__skeleton--title" />
				<div className="system-card__skeleton-actions">
					<div className="system-card__skeleton system-card__skeleton--action" />
					<div className="system-card__skeleton system-card__skeleton--action" />
				</div>
			</div>
			<div className="system-card__meta">
				<div className="system-card__skeleton system-card__skeleton--status" />
				<div className="system-card__skeleton system-card__skeleton--version" />
				<div className="system-card__skeleton system-card__skeleton--date" />
			</div>
		</div>
	) : (
		<div className="system-card__identity">
			<div className="system-card__header">
				{title ? (
					<h3 id={titleId} className="system-card__title">
						{title}
					</h3>
				) : (
					<span className="system-card__title" />
				)}
				{hasActions ? (
					<div className="system-card__actions">
						{showFavorite ? (
							<button
								type="button"
								className={[
									"btn",
									"btn--tertiary",
									"btn--small",
									"btn--icon-only",
									"system-card__favorite",
									disabled && "btn--disabled",
								]
									.filter(Boolean)
									.join(" ")}
								aria-pressed={favorite}
								aria-label={favorite ? "Remove from favourites" : "Favourite"}
								disabled={disabled}
								onClick={toggleFavorite}
							>
								<span
									className="btn__icon"
									style={{
										"--btn-icon-src": favorite
											? "url(/icons/icon-star-fill.svg)"
											: "url(/icons/icon-star.svg)",
									}}
									aria-hidden="true"
								/>
							</button>
						) : null}
						{showMenu && menu ? (
							<Popover
								align="end"
								defaultOpen={menuDefaultOpen}
								aria-label="System options"
								trigger={
									<Button
										role="tertiary"
										size="small"
										iconOnly
										label="More options"
										icon="/icons/icon-more.svg"
										disabled={disabled}
									/>
								}
							>
								{menu}
							</Popover>
						) : null}
					</div>
				) : null}
			</div>
			{hasMeta ? (
				<div className="system-card__meta">
					{showBadge ? <Badge label={badge} status={badgeStatus} /> : null}
					{showVersionText ? (
						<span className="system-card__meta-text">{version}</span>
					) : null}
					{showDateText ? (
						<span className="system-card__meta-text">{timestamp}</span>
					) : null}
				</div>
			) : null}
		</div>
	);

	return (
		<article
			className={classes}
			aria-labelledby={title && !loading ? titleId : undefined}
			aria-busy={loading || undefined}
			aria-disabled={disabled || undefined}
		>
			{loading ? <span className="system-card__sr">Loading</span> : null}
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
			{previewNode}
			{identityNode}
		</article>
	);
}
