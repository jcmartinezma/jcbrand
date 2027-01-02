import { useId } from "react";
import "./Input.css";

/**
 * @typedef {object} InputProps
 * @property {string} [placeholder]
 * @property {string} [value]
 * @property {string} [defaultValue]
 * @property {import("react").ChangeEventHandler<HTMLInputElement>} [onChange]
 * @property {boolean} [showLeadingIcon]
 * @property {boolean} [showShortcut]
 * @property {string} [shortcut]
 * @property {string} [leadingIcon]
 * @property {boolean} [error]
 * @property {boolean} [disabled]
 * @property {string} [type]
 * @property {string} [name]
 * @property {string} [id]
 * @property {string} [className]
 * @property {string} [aria-label]
 * @property {import("react").InputHTMLAttributes<HTMLInputElement>} [inputProps]
 */

/**
 * Compact text and search field from the JCBrand Input set.
 *
 * @param {InputProps & Omit<import("react").InputHTMLAttributes<HTMLInputElement>, "size" | "className">} props
 */
export function Input({
	placeholder = "Search...",
	value,
	defaultValue,
	onChange,
	showLeadingIcon = true,
	showShortcut = true,
	shortcut = "⌘K",
	leadingIcon = "/icons/icon-search.svg",
	error = false,
	disabled = false,
	type = "text",
	name,
	id,
	className,
	"aria-label": ariaLabel,
	...rest
}) {
	const generatedId = useId();
	const inputId = id || generatedId;
	const classes = [
		"input",
		error && "input--error",
		disabled && "input--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<div className={classes}>
			{showLeadingIcon ? (
				<span
					className="input__icon"
					style={{ "--input-icon-src": `url(${leadingIcon})` }}
					aria-hidden="true"
				/>
			) : null}
			<input
				{...rest}
				id={inputId}
				className="input__control"
				type={type}
				name={name}
				placeholder={placeholder}
				value={value}
				defaultValue={defaultValue}
				disabled={disabled}
				aria-invalid={error || undefined}
				aria-label={ariaLabel || placeholder || undefined}
				onChange={onChange}
			/>
			{showShortcut ? (
				<span className="input__shortcut" aria-hidden="true">
					{shortcut}
				</span>
			) : null}
		</div>
	);
}
