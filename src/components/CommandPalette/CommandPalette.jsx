import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./CommandPalette.css";

/**
 * @typedef {object} CommandPaletteItem
 * @property {string} id
 * @property {string} label
 * @property {string} [icon]
 * @property {string} [shortcut]
 * @property {string} [meta]
 * @property {string[]} [keywords]
 * @property {boolean} [disabled]
 *
 * @typedef {object} CommandPaletteGroup
 * @property {string} id
 * @property {string} label
 * @property {CommandPaletteItem[]} items
 *
 * @typedef {object} CommandPaletteProps
 * @property {boolean} [open]
 * @property {boolean} [defaultOpen]
 * @property {(open: boolean) => void} [onOpenChange]
 * @property {boolean} [overlay]
 * @property {string} [query]
 * @property {string} [defaultQuery]
 * @property {(query: string) => void} [onQueryChange]
 * @property {string} [placeholder]
 * @property {CommandPaletteGroup[]} [groups]
 * @property {CommandPaletteItem[]} [items]
 * @property {(item: CommandPaletteItem) => void} [onSelect]
 * @property {string} [emptyTitle]
 * @property {string} [emptyDescription]
 * @property {string} [closeLabel]
 * @property {string} [className]
 * @property {string} [aria-label]
 */

/**
 * @param {string} value
 */
function normalize(value) {
	return value.trim().toLowerCase();
}

/**
 * @param {CommandPaletteItem} item
 * @param {string} query
 */
function matchesQuery(item, query) {
	if (!query) return true;
	const haystack = [item.label, item.meta, item.shortcut, ...(item.keywords ?? [])]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();
	return haystack.includes(query);
}

/**
 * @param {CommandPaletteGroup[]} groups
 * @param {CommandPaletteItem[]} items
 * @param {string} query
 * @returns {CommandPaletteGroup[]}
 */
function visibleGroups(groups, items, query) {
	if (!query) return groups.filter((group) => group.items.length > 0);

	const source =
		items.length > 0
			? items
			: groups.flatMap((group) => group.items);
	const seen = new Set();
	const matched = [];

	for (const item of source) {
		if (seen.has(item.id) || !matchesQuery(item, query)) continue;
		seen.add(item.id);
		matched.push(item);
	}

	return matched.length > 0
		? [{ id: "results", label: "Results", items: matched }]
		: [];
}

/**
 * @param {{ label: string }} props
 */
function Kbd({ label }) {
	return (
		<span className="command-palette__kbd" aria-hidden="true">
			{label}
		</span>
	);
}

/**
 * Floating Command+K search. Empty query shows grouped actions. A typed query
 * shows matches, or the empty state when nothing matches.
 *
 * @param {CommandPaletteProps} props
 */
export function CommandPalette({
	open: openProp,
	defaultOpen = true,
	onOpenChange,
	overlay = false,
	query: queryProp,
	defaultQuery = "",
	onQueryChange,
	placeholder = "Search components, tokens, or pages...",
	groups = [],
	items = [],
	onSelect,
	emptyTitle,
	emptyDescription = "Try searching for components, tokens, or pages.",
	closeLabel = "Close",
	className,
	"aria-label": ariaLabel = "Command palette",
}) {
	const isOpenControlled = openProp !== undefined;
	const isQueryControlled = queryProp !== undefined;
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
	const [uncontrolledQuery, setUncontrolledQuery] = useState(defaultQuery);
	const open = overlay ? (isOpenControlled ? Boolean(openProp) : uncontrolledOpen) : true;
	const query = isQueryControlled ? queryProp : uncontrolledQuery;
	const normalizedQuery = normalize(query);
	const listId = useId();
	const inputId = useId();
	const titleId = useId();
	const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
	const dialogRef = useRef(/** @type {HTMLDivElement | null} */ (null));
	const previouslyFocused = useRef(/** @type {HTMLElement | null} */ (null));
	const onOpenChangeRef = useRef(onOpenChange);
	const [activeId, setActiveId] = useState(/** @type {string | null} */ (null));

	onOpenChangeRef.current = onOpenChange;

	const groupsShown = useMemo(
		() => visibleGroups(groups, items, normalizedQuery),
		[groups, items, normalizedQuery],
	);
	const flatItems = useMemo(
		() => groupsShown.flatMap((group) => group.items.filter((item) => !item.disabled)),
		[groupsShown],
	);
	const isEmptyQuery = normalizedQuery.length === 0;
	const isEmpty = !isEmptyQuery && flatItems.length === 0;
	const activeItem = flatItems.find((item) => item.id === activeId) ?? flatItems[0] ?? null;

	/**
	 * @param {boolean} next
	 */
	const setOpen = (next) => {
		if (!isOpenControlled) setUncontrolledOpen(next);
		onOpenChangeRef.current?.(next);
	};

	/**
	 * @param {string} next
	 */
	const setQuery = (next) => {
		if (!isQueryControlled) setUncontrolledQuery(next);
		onQueryChange?.(next);
	};

	const flatIds = flatItems.map((item) => item.id).join("\n");

	useEffect(() => {
		setActiveId(flatIds ? flatIds.split("\n")[0] : null);
	}, [normalizedQuery, flatIds]);

	useEffect(() => {
		if (!open) return undefined;

		previouslyFocused.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const frame = window.requestAnimationFrame(() => {
			inputRef.current?.focus();
		});

		if (!overlay) {
			return () => window.cancelAnimationFrame(frame);
		}

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			window.cancelAnimationFrame(frame);
			document.body.style.overflow = previousOverflow;
			previouslyFocused.current?.focus();
		};
	}, [open, overlay]);

	useEffect(() => {
		if (!open) return undefined;

		/**
		 * @param {KeyboardEvent} event
		 */
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				if (overlay) setOpen(false);
				return;
			}

			if (!overlay || event.key !== "Tab" || !dialogRef.current) return;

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
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open, overlay]);

	/**
	 * @param {CommandPaletteItem} item
	 */
	function choose(item) {
		if (item.disabled) return;
		onSelect?.(item);
		if (overlay) setOpen(false);
	}

	/**
	 * @param {import("react").KeyboardEvent<HTMLInputElement>} event
	 */
	function onInputKeyDown(event) {
		if (flatItems.length === 0) return;

		const currentIndex = Math.max(
			0,
			flatItems.findIndex((item) => item.id === activeItem?.id),
		);

		if (event.key === "ArrowDown") {
			event.preventDefault();
			const next = flatItems[(currentIndex + 1) % flatItems.length];
			setActiveId(next.id);
			return;
		}

		if (event.key === "ArrowUp") {
			event.preventDefault();
			const next =
				flatItems[(currentIndex - 1 + flatItems.length) % flatItems.length];
			setActiveId(next.id);
			return;
		}

		if (event.key === "Home") {
			event.preventDefault();
			setActiveId(flatItems[0].id);
			return;
		}

		if (event.key === "End") {
			event.preventDefault();
			setActiveId(flatItems[flatItems.length - 1].id);
			return;
		}

		if (event.key === "Enter" && activeItem) {
			event.preventDefault();
			choose(activeItem);
		}
	}

	if (!open) return null;

	const panel = (
		<div
			ref={dialogRef}
			className={["command-palette", className].filter(Boolean).join(" ")}
			role={overlay ? "dialog" : undefined}
			aria-modal={overlay ? "true" : undefined}
			aria-labelledby={overlay ? titleId : undefined}
			aria-label={overlay ? undefined : ariaLabel}
			tabIndex={overlay ? -1 : undefined}
		>
			{overlay ? (
				<h2 id={titleId} className="command-palette__sr">
					{ariaLabel}
				</h2>
			) : null}

			<div className="command-palette__header">
				<span className="command-palette__search-icon" aria-hidden="true" />
				<input
					ref={inputRef}
					id={inputId}
					className="command-palette__query"
					type="text"
					role="combobox"
					aria-autocomplete="list"
					aria-expanded="true"
					aria-controls={listId}
					aria-activedescendant={
						activeItem ? `${listId}-${activeItem.id}` : undefined
					}
					aria-label={placeholder}
					placeholder={placeholder}
					value={query}
					autoComplete="off"
					spellCheck={false}
					onChange={(event) => setQuery(event.target.value)}
					onKeyDown={onInputKeyDown}
				/>
				<Kbd label="ESC" />
			</div>

			{isEmpty ? (
				<div className="command-palette__empty" role="status">
					<span
						className="command-palette__empty-icon"
						aria-hidden="true"
					/>
					<p className="command-palette__empty-title">
						{emptyTitle || `No results for "${query.trim()}"`}
					</p>
					<p className="command-palette__empty-copy">{emptyDescription}</p>
				</div>
			) : (
				<div
					id={listId}
					className={[
						"command-palette__results",
						!isEmptyQuery && "command-palette__results--reserved",
					]
						.filter(Boolean)
						.join(" ")}
					role="listbox"
					aria-label="Results"
				>
					{groupsShown.map((group, groupIndex) => (
						<div className="command-palette__group" key={group.id}>
							{groupIndex > 0 ? (
								<div
									className="command-palette__divider"
									role="separator"
								/>
							) : null}
							<p className="command-palette__group-label">
								{group.label}
							</p>
							{group.items.map((item) => {
								const selected = item.id === activeItem?.id;
								return (
									<button
										key={item.id}
										id={`${listId}-${item.id}`}
										type="button"
										className={[
											"command-palette__item",
											selected && "command-palette__item--selected",
										]
											.filter(Boolean)
											.join(" ")}
										role="option"
										aria-selected={selected}
										disabled={item.disabled}
										onMouseEnter={() => {
											if (!item.disabled) setActiveId(item.id);
										}}
										onClick={() => choose(item)}
									>
										{item.icon ? (
											<span
												className="command-palette__item-icon"
												style={{
													"--command-palette-icon": `url(${item.icon})`,
												}}
												aria-hidden="true"
											/>
										) : null}
										<span className="command-palette__item-label">
											{item.label}
										</span>
										{item.shortcut ? (
											<Kbd label={item.shortcut} />
										) : null}
										{item.meta ? (
											<span className="command-palette__item-meta">
												{item.meta}
											</span>
										) : null}
									</button>
								);
							})}
						</div>
					))}
				</div>
			)}

			<div className="command-palette__footer">
				{isEmpty ? null : (
					<>
						<span className="command-palette__hint">
							<Kbd label="↑↓" />
							<span>Navigate</span>
						</span>
						<span className="command-palette__hint">
							<Kbd label="↵" />
							<span>Open</span>
						</span>
					</>
				)}
				<span className="command-palette__hint">
					<Kbd label="ESC" />
					<span>Close</span>
				</span>
			</div>
		</div>
	);

	if (!overlay || typeof document === "undefined") return panel;

	return createPortal(
		<div className="command-palette-overlay">
			<button
				type="button"
				className="command-palette-overlay__scrim"
				aria-label={closeLabel}
				tabIndex={-1}
				onClick={() => setOpen(false)}
			/>
			{panel}
		</div>,
		document.body,
	);
}
