import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { CommandPalette } from "./index.js";
import "./CommandPalette.stories.css";

const DEFAULT_GROUPS = [
	{
		id: "quick-actions",
		label: "Quick actions",
		items: [
			{
				id: "all-systems",
				label: "Go to All systems",
				icon: "/icons/icon-home.svg",
			},
			{
				id: "toggle-theme",
				label: "Switch Light / Dark Theme",
				icon: "/icons/icon-sun.svg",
				shortcut: "⌘J",
			},
			{
				id: "typography-scale",
				label: "Typography & Type Scale",
				icon: "/icons/icon-typography.svg",
			},
			{
				id: "motion",
				label: "Motion & Microinteractions",
				icon: "/icons/icon-motion.svg",
			},
		],
	},
	{
		id: "recent",
		label: "Recent",
		items: [
			{
				id: "bravo",
				label: "BRAVO Design System",
				icon: "/icons/icon-star.svg",
				meta: "System",
			},
		],
	},
];

const SEARCH_ITEMS = [
	{
		id: "color-tokens",
		label: "Color tokens",
		icon: "/icons/icon-brand.svg",
		meta: "Foundations",
		keywords: ["token", "color"],
	},
	{
		id: "typography-tokens",
		label: "Typography tokens",
		icon: "/icons/icon-typography.svg",
		meta: "Foundations",
		keywords: ["token", "type"],
	},
	{
		id: "motion-tokens",
		label: "Motion tokens",
		icon: "/icons/icon-motion.svg",
		meta: "Foundations",
		keywords: ["token", "motion"],
	},
	{
		id: "bravo-tokens",
		label: "BRAVO Design System · Tokens",
		icon: "/icons/icon-star.svg",
		meta: "System",
		keywords: ["token", "bravo"],
	},
	...DEFAULT_GROUPS.flatMap((group) => group.items),
];

/** @type {import('@storybook/react-vite').Meta<typeof CommandPalette>} */
const meta = {
	title: "Components/CommandPalette",
	component: CommandPalette,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Command+K search from the JCBrand Command Palette set. The empty query shows quick actions and recent items. A typed query shows matches, or the empty state when nothing matches. The selected row uses `--color-bg-highlight` and a `--color-border-brand` rail. Arrow keys move the selection, Enter opens it, and Escape closes the overlay.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		query: {
			control: "text",
			description: "Current search text. Empty shows the default groups.",
		},
		placeholder: { control: "text" },
		overlay: {
			control: "boolean",
			description: "Opens the palette over a scrim.",
		},
		open: { control: "boolean" },
		groups: { control: "object" },
		items: { control: "object" },
		emptyTitle: { control: "text" },
		emptyDescription: { control: "text" },
		onSelect: { table: { disable: true } },
		onQueryChange: { table: { disable: true } },
		onOpenChange: { table: { disable: true } },
		className: { table: { disable: true } },
		defaultQuery: { table: { disable: true } },
		defaultOpen: { table: { disable: true } },
		closeLabel: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
	},
	args: {
		onSelect: fn(),
		onQueryChange: fn(),
		onOpenChange: fn(),
		placeholder: "Search components, tokens, or pages...",
		query: "",
		overlay: false,
		open: true,
		groups: DEFAULT_GROUPS,
		items: SEARCH_ITEMS,
		emptyDescription: "Try searching for components, tokens, or pages.",
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof CommandPalette>} args
 */
function ControlledPalette(args) {
	const [query, setQuery] = useState(args.query ?? "");

	useEffect(() => {
		setQuery(args.query ?? "");
	}, [args.query]);

	return (
		<div className="command-palette-story">
			<CommandPalette
				{...args}
				query={query}
				onQueryChange={(next) => {
					setQuery(next);
					args.onQueryChange?.(next);
				}}
			/>
		</div>
	);
}

export const Default = {
	render: (args) => <ControlledPalette {...args} />,
};

export const Results = {
	args: {
		query: "token",
	},
	render: (args) => <ControlledPalette {...args} />,
};

export const Empty = {
	args: {
		query: "carousel",
	},
	render: (args) => <ControlledPalette {...args} />,
};

export const Open = {
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				story: "Command+K or the button opens the palette. Escape, the scrim, or choosing a result closes it.",
			},
		},
	},
	render: function OpenStory(args) {
		const [open, setOpen] = useState(false);
		const [query, setQuery] = useState("");

		useEffect(() => {
			/**
			 * @param {KeyboardEvent} event
			 */
			function onKeyDown(event) {
				if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
					event.preventDefault();
					setOpen(true);
					setQuery("");
				}
			}

			document.addEventListener("keydown", onKeyDown);
			return () => document.removeEventListener("keydown", onKeyDown);
		}, []);

		return (
			<div
				className="command-palette-story command-palette-story--overlay"
				style={{ padding: "var(--spacing-xl)" }}
			>
				{open ? null : (
					<Button label="Open command palette" onClick={() => setOpen(true)} />
				)}
				<CommandPalette
					{...args}
					overlay
					open={open}
					query={query}
					onQueryChange={(next) => {
						setQuery(next);
						args.onQueryChange?.(next);
					}}
					onOpenChange={(next) => {
						setOpen(next);
						args.onOpenChange?.(next);
					}}
					onSelect={(item) => {
						args.onSelect?.(item);
					}}
				/>
			</div>
		);
	},
};
