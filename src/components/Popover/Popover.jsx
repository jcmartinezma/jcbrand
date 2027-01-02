import {
	cloneElement,
	createContext,
	isValidElement,
	useContext,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import "./Popover.css";

/**
 * @typedef {"start" | "center" | "end"} PopoverAlign
 * @typedef {"bottom" | "top"} PopoverSide
 *
 * @typedef {{ close: () => void }} PopoverContextValue
 */

const PopoverContext = createContext(
	/** @type {PopoverContextValue | null} */ (null),
);

/**
 * @typedef {object} PopoverProps
 * @property {boolean} [open]
 * @property {boolean} [defaultOpen]
 * @property {(open: boolean) => void} [onOpenChange]
 * @property {import("react").ReactElement} trigger
 * @property {import("react").ReactNode} [children]
 * @property {PopoverAlign} [align]
 * @property {PopoverSide} [side]
 * @property {string} [aria-label]
 * @property {string} [className]
 */

/**
 * Floating surface anchored to a trigger. Hosts menu items, labels, swatches, or custom content.
 *
 * @param {PopoverProps} props
 */
export function Popover({
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	trigger,
	children,
	align = "start",
	side = "bottom",
	"aria-label": ariaLabel = "Options",
	className,
}) {
	const isControlled = openProp !== undefined;
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
	const open = isControlled ? Boolean(openProp) : uncontrolledOpen;
	const rootRef = useRef(/** @type {HTMLDivElement | null} */ (null));
	const panelRef = useRef(/** @type {HTMLDivElement | null} */ (null));
	const onOpenChangeRef = useRef(onOpenChange);
	const triggerId = useId();
	const panelId = useId();

	onOpenChangeRef.current = onOpenChange;

	/**
	 * @param {boolean} next
	 */
	const setOpen = (next) => {
		if (!isControlled) setUncontrolledOpen(next);
		onOpenChangeRef.current?.(next);
	};

	useEffect(() => {
		if (!open) return undefined;

		const frame = window.requestAnimationFrame(() => {
			const focusable = panelRef.current?.querySelector(
				'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
			);
			if (focusable instanceof HTMLElement) {
				focusable.focus();
			} else {
				panelRef.current?.focus();
			}
		});

		/**
		 * @param {MouseEvent} event
		 */
		const onPointerDown = (event) => {
			const target = event.target;
			if (!(target instanceof Node)) return;
			if (rootRef.current?.contains(target)) return;
			setOpen(false);
		};

		/**
		 * @param {KeyboardEvent} event
		 */
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				setOpen(false);
			}
		};

		document.addEventListener("mousedown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);

		return () => {
			window.cancelAnimationFrame(frame);
			document.removeEventListener("mousedown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const triggerNode = isValidElement(trigger)
		? cloneElement(trigger, {
				id: trigger.props.id ?? triggerId,
				"aria-haspopup": trigger.props["aria-haspopup"] ?? "menu",
				"aria-expanded": open,
				"aria-controls": open ? panelId : undefined,
				onClick: (event) => {
					trigger.props.onClick?.(event);
					if (event.defaultPrevented) return;
					setOpen(!open);
				},
			})
		: trigger;

	const classes = ["popover", className].filter(Boolean).join(" ");
	const panelClasses = [
		"popover__panel",
		`popover__panel--${side}`,
		`popover__panel--align-${align}`,
	].join(" ");

	return (
		<div ref={rootRef} className={classes}>
			{triggerNode}
			{open ? (
				<PopoverContext.Provider value={{ close: () => setOpen(false) }}>
					<div
						ref={panelRef}
						id={panelId}
						className={panelClasses}
						role="menu"
						aria-label={ariaLabel}
						tabIndex={-1}
					>
						{children}
					</div>
				</PopoverContext.Provider>
			) : null}
		</div>
	);
}

/**
 * @typedef {"default" | "danger"} PopoverItemTone
 *
 * @typedef {object} PopoverItemProps
 * @property {string} label
 * @property {PopoverItemTone} [tone]
 * @property {string} [icon]
 * @property {boolean} [disabled]
 * @property {boolean} [closeOnSelect]
 * @property {() => void} [onSelect]
 * @property {import("react").MouseEventHandler<HTMLButtonElement>} [onClick]
 * @property {string} [className]
 */

/**
 * @param {PopoverItemProps} props
 */
export function PopoverItem({
	label,
	tone = "default",
	icon,
	disabled = false,
	closeOnSelect = true,
	onSelect,
	onClick,
	className,
}) {
	const ctx = useContext(PopoverContext);
	const classes = [
		"popover__item",
		tone === "danger" && "popover__item--danger",
		disabled && "popover__item--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<button
			type="button"
			className={classes}
			role="menuitem"
			disabled={disabled}
			onClick={(event) => {
				onClick?.(event);
				if (event.defaultPrevented || disabled) return;
				onSelect?.();
				if (closeOnSelect) ctx?.close();
			}}
		>
			{icon ? (
				<span
					className="popover__item-icon"
					style={{ "--popover-item-icon": `url(${icon})` }}
					aria-hidden="true"
				/>
			) : null}
			<span className="popover__item-label">{label}</span>
		</button>
	);
}

/**
 * @typedef {object} PopoverDividerProps
 * @property {string} [className]
 */

/**
 * @param {PopoverDividerProps} [props]
 */
export function PopoverDivider({ className } = {}) {
	return (
		<div
			className={["popover__divider", className].filter(Boolean).join(" ")}
			role="separator"
		/>
	);
}

/**
 * @typedef {object} PopoverLabelProps
 * @property {import("react").ReactNode} children
 * @property {string} [className]
 */

/**
 * @param {PopoverLabelProps} props
 */
export function PopoverLabel({ children, className }) {
	return (
		<div className={["popover__label", className].filter(Boolean).join(" ")}>
			{children}
		</div>
	);
}

/**
 * @typedef {object} PopoverSectionProps
 * @property {import("react").ReactNode} [children]
 * @property {string} [className]
 */

/**
 * @param {PopoverSectionProps} props
 */
export function PopoverSection({ children, className }) {
	return (
		<div className={["popover__section", className].filter(Boolean).join(" ")}>
			{children}
		</div>
	);
}

/**
 * @typedef {object} PopoverSwatchProps
 * @property {string} value
 * @property {string} [label]
 * @property {string} [color]
 * @property {boolean} [none]
 * @property {boolean} [selected]
 * @property {(value: string) => void} [onSelect]
 * @property {string} [className]
 */

/**
 * @param {PopoverSwatchProps} props
 */
export function PopoverSwatch({
	value,
	label,
	color,
	none = false,
	selected = false,
	onSelect,
	className,
}) {
	const classes = [
		"popover__swatch",
		none && "popover__swatch--none",
		selected && "popover__swatch--selected",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<button
			type="button"
			className={classes}
			role="menuitemradio"
			aria-checked={selected}
			aria-label={label || value}
			style={none || !color ? undefined : { "--popover-swatch-color": color }}
			onClick={() => onSelect?.(value)}
		/>
	);
}

/**
 * @typedef {{ value: string, label?: string, color?: string, none?: boolean }} PopoverSwatchOption
 *
 * @typedef {object} PopoverSwatchGroupProps
 * @property {PopoverSwatchOption[]} options
 * @property {string} [value]
 * @property {(value: string) => void} [onChange]
 * @property {string} [aria-label]
 * @property {string} [className]
 */

/**
 * @param {PopoverSwatchGroupProps} props
 */
export function PopoverSwatchGroup({
	options,
	value,
	onChange,
	"aria-label": ariaLabel = "Color",
	className,
}) {
	return (
		<div
			className={["popover__swatches", className].filter(Boolean).join(" ")}
			role="group"
			aria-label={ariaLabel}
		>
			{options.map((option) => (
				<PopoverSwatch
					key={option.value}
					value={option.value}
					label={option.label}
					color={option.color}
					none={option.none}
					selected={value === option.value}
					onSelect={onChange}
				/>
			))}
		</div>
	);
}
