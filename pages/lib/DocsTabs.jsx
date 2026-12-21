import { useEffect, useId, useMemo, useState } from "react";
import { groupsOf } from "./tokens.mjs";
import { TokenSpecimens } from "./TokenSpecimens.jsx";

/**
 * @typedef {{ label: string, category: string, layer: string }} TokenLayerTab
 */

function groupHeadingId(groupId) {
	return `token-${groupId.replaceAll(".", "-")}`;
}

/**
 * Tabs for Foundations token layers. Only the active layer is mounted.
 * TOC markup mirrors Storybook’s page TOC so shared `.sbdocs .toc-list` styles apply.
 *
 * @param {{ layers: TokenLayerTab[], initial?: number }} props
 */
export function DocsTabs({ layers, initial = 0 }) {
	const baseId = useId();
	const [active, setActive] = useState(
		Math.min(Math.max(initial, 0), Math.max(layers.length - 1, 0)),
	);
	const [activeHeading, setActiveHeading] = useState(/** @type {string | null} */ (null));
	const current = layers[active];
	const category = current?.category;
	const layer = current?.layer;
	const toc = useMemo(
		() => (category && layer ? groupsOf(category, layer) : []),
		[category, layer],
	);

	useEffect(() => {
		if (toc.length === 0) {
			setActiveHeading(null);
			return undefined;
		}

		const ids = toc.flatMap((group) => [
			groupHeadingId(group.id),
			...group.subgroups.map((subgroup) => groupHeadingId(`${group.id}.${subgroup.id}`)),
		]);
		setActiveHeading(ids[0] ?? null);

		const onScroll = () => {
			let currentId = ids[0] ?? null;
			for (const id of ids) {
				const heading = document.getElementById(id);
				if (heading && heading.getBoundingClientRect().top <= 96) {
					currentId = id;
				}
			}
			setActiveHeading(currentId);
		};

		window.addEventListener("scroll", onScroll, { passive: true, capture: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll, { capture: true });
	}, [toc]);

	/**
	 * @param {import("react").KeyboardEvent<HTMLDivElement>} event
	 */
	const onKeyDown = (event) => {
		if (event.key === "ArrowRight") {
			event.preventDefault();
			setActive((value) => (value + 1) % layers.length);
		} else if (event.key === "ArrowLeft") {
			event.preventDefault();
			setActive((value) => (value - 1 + layers.length) % layers.length);
		} else if (event.key === "Home") {
			event.preventDefault();
			setActive(0);
		} else if (event.key === "End") {
			event.preventDefault();
			setActive(layers.length - 1);
		}
	};

	/**
	 * @param {import("react").MouseEvent<HTMLAnchorElement>} event
	 * @param {string} id
	 */
	const jumpTo = (event, id) => {
		event.preventDefault();
		const target = document.getElementById(id);
		if (!(target instanceof HTMLElement)) return;
		target.scrollIntoView({ behavior: "smooth", block: "start" });
		setActiveHeading(id);
	};

	if (!current) return null;

	return (
		<div className="jc-color-layers">
			<div
				className="jc-tabs__list"
				role="tablist"
				aria-label="Token layers"
				onKeyDown={onKeyDown}
			>
				{layers.map((layer, index) => {
					const selected = index === active;
					return (
						<button
							key={layer.label}
							type="button"
							role="tab"
							id={`${baseId}-tab-${index}`}
							className={
								selected ? "jc-tabs__tab jc-tabs__tab--active" : "jc-tabs__tab"
							}
							aria-selected={selected}
							aria-controls={`${baseId}-panel`}
							tabIndex={selected ? 0 : -1}
							onClick={() => setActive(index)}
						>
							{layer.label}
						</button>
					);
				})}
			</div>

			<div
				role="tabpanel"
				id={`${baseId}-panel`}
				className="jc-color-layers__main"
				aria-labelledby={`${baseId}-tab-${active}`}
			>
				<TokenSpecimens category={current.category} layer={current.layer} />
			</div>

			{toc.length > 0 ? (
				<aside className="jc-color-layers__toc" aria-label={current.label}>
					<nav>
						<div className="toc-wrapper">
							<ul className="toc-list">
								{toc.map((group) => {
									const id = groupHeadingId(group.id);
									const isActive =
										id === activeHeading ||
										group.subgroups.some(
											(subgroup) =>
												groupHeadingId(`${group.id}.${subgroup.id}`) === activeHeading,
										);
									return (
										<li
											key={group.id}
											className={
												isActive ? "toc-list-item is-active-li" : "toc-list-item"
											}
										>
											<a
												href={`#${id}`}
												aria-current={id === activeHeading ? "true" : undefined}
												onClick={(event) => jumpTo(event, id)}
											>
												{group.label}
											</a>
											{group.subgroups.length > 0 ? (
												<ul className="toc-list">
													{group.subgroups.map((subgroup) => {
														const subId = groupHeadingId(`${group.id}.${subgroup.id}`);
														const subActive = subId === activeHeading;
														return (
															<li
																key={subgroup.id}
																className={
																	subActive
																		? "toc-list-item is-active-li"
																		: "toc-list-item"
																}
															>
																<a
																	href={`#${subId}`}
																	aria-current={subActive ? "true" : undefined}
																	onClick={(event) => jumpTo(event, subId)}
																>
																	{subgroup.label}
																</a>
															</li>
														);
													})}
												</ul>
											) : null}
										</li>
									);
								})}
							</ul>
						</div>
					</nav>
				</aside>
			) : null}
		</div>
	);
}
