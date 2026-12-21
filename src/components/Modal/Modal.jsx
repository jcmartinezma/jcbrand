import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button";
import "./Modal.css";

/**
 * @typedef {"default" | "feature"} ModalVariant
 *
 * @typedef {object} ModalProps
 * @property {boolean} open
 * @property {() => void} [onClose]
 * @property {ModalVariant} [variant]
 * @property {string} [eyebrow]
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [image]
 * @property {string} [imageAlt]
 * @property {string} [video]
 * @property {import("react").ReactNode} [media]
 * @property {import("react").ReactNode} [children]
 * @property {import("react").ReactNode} [actions]
 * @property {number} [step]
 * @property {number} [stepCount]
 * @property {(step: number) => void} [onStepChange]
 * @property {boolean} [closeOnScrim]
 * @property {string} [closeLabel]
 * @property {string} [className]
 */

/**
 * @param {ModalProps} props
 */
export function Modal({
	open,
	onClose,
	variant = "default",
	eyebrow = "",
	title = "",
	description = "",
	image = "",
	imageAlt = "",
	video = "",
	media = null,
	children,
	actions,
	step = 0,
	stepCount = 0,
	onStepChange,
	closeOnScrim = true,
	closeLabel = "Close",
	className,
}) {
	const titleId = useId();
	const descriptionId = useId();
	const stepsId = useId();
	const dialogRef = useRef(/** @type {HTMLDivElement | null} */ (null));
	const videoRef = useRef(/** @type {HTMLVideoElement | null} */ (null));
	const previouslyFocused = useRef(/** @type {HTMLElement | null} */ (null));

	const isFeature = variant === "feature";
	const hasSteps = stepCount > 1;
	const hasDescription = Boolean(description);
	const hasHeader = Boolean(eyebrow || title);
	const hasBody = hasDescription || Boolean(children);
	const activeStep = Math.min(Math.max(step, 0), Math.max(stepCount - 1, 0));
	const classes = ["modal", `modal--${variant}`, className]
		.filter(Boolean)
		.join(" ");

	useEffect(() => {
		if (!open) return undefined;

		previouslyFocused.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const frame = window.requestAnimationFrame(() => {
			dialogRef.current?.focus();
		});

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		/**
		 * @param {KeyboardEvent} event
		 */
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose?.();
				return;
			}

			if (event.key !== "Tab" || !dialogRef.current) return;

			const focusable = dialogRef.current.querySelectorAll(
				'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
			);

			if (focusable.length === 0) {
				event.preventDefault();
				dialogRef.current.focus();
				return;
			}

			const first = /** @type {HTMLElement} */ (focusable[0]);
			const last = /** @type {HTMLElement} */ (
				focusable[focusable.length - 1]
			);

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);

		return () => {
			window.cancelAnimationFrame(frame);
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", onKeyDown);
			previouslyFocused.current?.focus();
		};
	}, [open, onClose]);

	useEffect(() => {
		const el = videoRef.current;
		if (!el || !open || !video) return undefined;

		el.muted = true;

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const sync = () => {
			if (motion.matches) {
				el.pause();
				return;
			}

			const play = el.play();
			if (play) play.catch(() => {});
		};

		sync();
		motion.addEventListener("change", sync);

		return () => motion.removeEventListener("change", sync);
	}, [open, video]);

	if (!open || typeof document === "undefined") return null;

	const steps = hasSteps ? (
		<ol id={stepsId} className="modal__steps" aria-label="Steps">
			{Array.from({ length: stepCount }, (_, index) => {
				const current = index === activeStep;
				return (
					<li key={index}>
						<button
							type="button"
							className="modal__step"
							aria-label={`Step ${index + 1} of ${stepCount}`}
							aria-current={current ? "step" : undefined}
							disabled={!onStepChange}
							onClick={() => onStepChange?.(index)}
						/>
					</li>
				);
			})}
		</ol>
	) : null;

	const eyebrowNode = eyebrow ? (
		<p className="modal__eyebrow">{eyebrow}</p>
	) : null;

	const titleNode = title ? (
		<h2 id={titleId} className="modal__title">
			{title}
		</h2>
	) : null;

	const descriptionNode = hasDescription ? (
		<p id={descriptionId} className="modal__description">
			{description}
		</p>
	) : null;

	const bodyNode = children ? (
		<div className="modal__body">{children}</div>
	) : null;

	return createPortal(
		<div className={classes}>
			<button
				type="button"
				className="modal__scrim"
				aria-label={closeLabel}
				tabIndex={-1}
				onClick={() => {
					if (closeOnScrim) onClose?.();
				}}
			/>

			<div
				ref={dialogRef}
				className="modal__dialog"
				role="dialog"
				aria-modal="true"
				aria-labelledby={title ? titleId : undefined}
				aria-describedby={
					hasDescription ? descriptionId : hasSteps ? stepsId : undefined
				}
				tabIndex={-1}
			>
				{onClose && (
					<Button
						className="modal__close"
						role="secondary"
						iconOnly
						icon="/icons/icon-close.svg"
						aria-label={closeLabel}
						onClick={onClose}
					/>
				)}

				{media ? (
					media
				) : video ? (
					<video
						ref={videoRef}
						key={video}
						className="modal__image"
						src={video}
						poster={image || undefined}
						muted
						loop
						playsInline
						autoPlay
						aria-hidden="true"
					/>
				) : (
					image && (
						<img className="modal__image" src={image} alt={imageAlt} />
					)
				)}

				{isFeature ? (
					<>
						{steps}
						{(hasHeader || hasBody || actions) && (
							<div className="modal__panel">
								{(hasHeader || hasBody) && (
									<div className="modal__content">
										{eyebrowNode}
										{titleNode}
										{descriptionNode}
										{bodyNode}
									</div>
								)}
								{actions && (
									<div className="modal__actions">{actions}</div>
								)}
							</div>
						)}
					</>
				) : (
					<>
						{hasHeader && (
							<div className="modal__header">
								{eyebrowNode}
								{titleNode}
							</div>
						)}
						{hasBody && (
							<div className="modal__main">
								{descriptionNode}
								{bodyNode}
							</div>
						)}
						{(actions || steps) && (
							<div className="modal__footer">
								{actions && (
									<div className="modal__actions">{actions}</div>
								)}
								{steps}
							</div>
						)}
					</>
				)}
			</div>
		</div>,
		document.body,
	);
}
