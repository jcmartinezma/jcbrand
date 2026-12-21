import { createPortal } from "react-dom";
import "./Snackbar.css";

/**
 * @typedef {object} SnackbarProps
 * @property {boolean} open
 * @property {string} message
 * @property {string} [icon] Optional leading icon URL (mask).
 * @property {"status" | "alert"} [role]
 * @property {string} [className]
 */

/**
 * Short bottom notice using feedback colors. Optional leading icon.
 *
 * @param {SnackbarProps} props
 */
export function Snackbar({
	open,
	message,
	icon = "",
	role = "status",
	className,
}) {
	if (!open || typeof document === "undefined") return null;

	const classes = ["snackbar", className].filter(Boolean).join(" ");
	const live = role === "alert" ? "assertive" : "polite";

	return createPortal(
		<div className={classes}>
			<div
				className="snackbar__surface"
				role={role}
				aria-live={live}
				aria-atomic="true"
			>
				{icon ? (
					<span
						className="snackbar__icon"
						style={{ "--snackbar-icon": `url(${icon})` }}
						aria-hidden="true"
					/>
				) : null}
				<p className="snackbar__message">{message}</p>
			</div>
		</div>,
		document.body,
	);
}
