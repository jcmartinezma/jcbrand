import { useId, useRef, useState } from "react";
import "./SegmentedControl.css";

/**
 * @typedef {"small" | "medium"} SegmentedControlSize
 *
 * @typedef {object} SegmentedControlOption
 * @property {string} value
 * @property {string} label
 * @property {string} [icon]
 * @property {boolean} [disabled]
 *
 * @typedef {object} SegmentedControlProps
 * @property {SegmentedControlOption[]} options
 * @property {string} [value]
 * @property {string} [defaultValue]
 * @property {(value: string) => void} [onValueChange]
 * @property {SegmentedControlSize} [size]
 * @property {boolean} [showLabel]
 * @property {boolean} [showLeadingIcon]
 * @property {string} [icon]
 * @property {boolean} [disabled]
 * @property {string} [aria-label]
 * @property {string} [className]
 * @property {string} [id]
 */

/**
 * @param {SegmentedControlOption[]} options
 * @param {string | undefined} preferred
 */
function resolveValue(options, preferred) {
	if (preferred && options.some((option) => option.value === preferred)) {
		return preferred;
	}
	return options[0]?.value ?? "";
}

/**
 * Single-selection control for filters, views, or paths on the same screen.
 *
 * @param {SegmentedControlProps} props
 */
export function SegmentedControl({
	options = [],
	value,
	defaultValue,
	onValueChange,
	size = "small",
	showLabel = true,
	showLeadingIcon = false,
	icon = "/icons/icon-star.svg",
	disabled = false,
	"aria-label": ariaLabel,
	className,
	id,
}) {
	const labelId = useId();
	const groupRef = useRef(null);
	const [uncontrolled, setUncontrolled] = useState(() =>
		resolveValue(options, defaultValue),
	);
	const selected = resolveValue(options, value ?? uncontrolled);
	const enabled = options.filter(
		(option) => !disabled && !option.disabled,
	);
	const tabValue =
		enabled.find((option) => option.value === selected)?.value ??
		enabled[0]?.value;

	const classes = [
		"segmented",
		`segmented--${size}`,
		!showLabel && "segmented--icon-only",
		disabled && "segmented--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	/**
	 * @param {string} next
	 */
	function select(next) {
		if (disabled || next === selected) return;
		const option = options.find((item) => item.value === next);
		if (!option || option.disabled) return;
		if (value === undefined) setUncontrolled(next);
		onValueChange?.(next);
	}

	/**
	 * @param {import("react").KeyboardEvent<HTMLDivElement>} event
	 */
	function onKeyDown(event) {
		if (enabled.length === 0) return;
		const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
		if (!keys.includes(event.key)) return;
		event.preventDefault();

		const currentIndex = Math.max(
			0,
			enabled.findIndex((option) => option.value === selected),
		);
		let nextIndex = currentIndex;
		if (event.key === "Home") nextIndex = 0;
		else if (event.key === "End") nextIndex = enabled.length - 1;
		else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
			nextIndex = (currentIndex + 1) % enabled.length;
		} else {
			nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
		}

		const next = enabled[nextIndex];
		select(next.value);
		const button = groupRef.current?.querySelector(
			`[data-value="${CSS.escape(next.value)}"]`,
		);
		button?.focus();
	}

	return (
		<div
			ref={groupRef}
			id={id}
			className={classes}
			role="radiogroup"
			aria-label={ariaLabel}
			aria-labelledby={ariaLabel ? undefined : labelId}
			aria-disabled={disabled || undefined}
			onKeyDown={onKeyDown}
		>
			{!ariaLabel ? (
				<span id={labelId} className="segmented__sr">
					Segmented control
				</span>
			) : null}
			{options.map((option) => {
				const isSelected = option.value === selected;
				const isDisabled = disabled || Boolean(option.disabled);
				const optionIcon = option.icon || icon;
				const itemClass = [
					"segmented__item",
					isSelected && "segmented__item--selected",
				]
					.filter(Boolean)
					.join(" ");

				return (
					<button
						key={option.value}
						type="button"
						className={itemClass}
						role="radio"
						aria-checked={isSelected}
						aria-label={showLabel ? undefined : option.label}
						data-value={option.value}
						disabled={isDisabled}
						tabIndex={option.value === tabValue ? 0 : -1}
						onClick={() => select(option.value)}
					>
						{showLeadingIcon ? (
							<span className="segmented__icon-slot" aria-hidden="true">
								<span
									className="segmented__icon"
									style={{ "--segmented-icon-src": `url(${optionIcon})` }}
								/>
							</span>
						) : null}
						{showLabel ? (
							<span className="segmented__label">{option.label}</span>
						) : null}
					</button>
				);
			})}
		</div>
	);
}
