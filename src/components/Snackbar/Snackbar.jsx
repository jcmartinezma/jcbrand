import { createPortal } from "react-dom";
import { Button } from "../Button";
import "./Snackbar.css";

/**
 * @typedef {"neutral" | "success" | "warning" | "error" | "info"} SnackbarStatus
 * @typedef {"status" | "alert"} SnackbarRole
 */

const STATUS_ICONS = {
	neutral: "/icons/icon-info.svg",
	success: "/icons/icon-check.svg",
	warning: "/icons/icon-warning.svg",
	error: "/icons/icon-close.svg",
	info: "/icons/icon-info.svg",
};

/**
 * @typedef {object} SnackbarProps
 * @property {boolean} open
 * @property {string} message
 * @property {string} [description]
 * @property {SnackbarStatus} [status]
 * @property {boolean} [showIcon]
 * @property {string} [icon] Optional icon URL. Defaults to the status icon.
 * @property {boolean} [showClose]
 * @property {() => void} [onClose]
 * @property {string} [closeLabel]
 * @property {SnackbarRole} [role]
 * @property {boolean} [inline] Render in place instead of the viewport overlay.
 * @property {string} [className]
 */

/**
 * Compact floating feedback. Status picks the icon and its color.
 *
 * @param {SnackbarProps} props
 */
export function Snackbar({
	open,
	message,
	description = "",
	status = "neutral",
	showIcon = true,
	icon = "",
	showClose = true,
	onClose,
	closeLabel = "Close",
	role,
	inline = false,
	className,
}) {
	if (!open) return null;
	if (!inline && typeof document === "undefined") return null;

	const resolvedStatus = STATUS_ICONS[status] ? status : "neutral";
	const resolvedRole =
		role ??
		(resolvedStatus === "error" || resolvedStatus === "warning"
			? "alert"
			: "status");
	const live = resolvedRole === "alert" ? "assertive" : "polite";
	const iconSrc = icon || STATUS_ICONS[resolvedStatus];
	const classes = [
		"snackbar",
		`snackbar--${resolvedStatus}`,
		inline && "snackbar--inline",
		!showClose && "snackbar--plain",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const node = (
		<div className={classes}>
			<div
				className="snackbar__surface"
				role={resolvedRole}
				aria-live={live}
				aria-atomic="true"
			>
				<div className="snackbar__content">
					{showIcon ? (
						<span
							className="snackbar__icon"
							style={{ "--snackbar-icon": `url(${iconSrc})` }}
							aria-hidden="true"
						/>
					) : null}
					<div className="snackbar__text">
						<p className="snackbar__message">{message}</p>
						{description ? (
							<p className="snackbar__description">{description}</p>
						) : null}
					</div>
				</div>
				{showClose ? (
					<Button
						className="snackbar__close"
						role="tertiary"
						size="small"
						iconOnly
						icon="/icons/icon-close.svg"
						aria-label={closeLabel}
						onClick={onClose}
					/>
				) : null}
			</div>
		</div>
	);

	if (inline) return node;
	return createPortal(node, document.body);
}
