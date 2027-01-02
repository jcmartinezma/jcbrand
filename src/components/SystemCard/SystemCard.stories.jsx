import { fn } from "storybook/test";
import { PopoverDivider, PopoverItem } from "../Popover";
import { SystemCard } from "./index.js";

const PALETTE = [
	"var(--color-white)",
	"var(--color-gray-50)",
	"var(--color-gray-100)",
	"var(--color-gray-200)",
	"var(--color-gray-300)",
	"var(--color-gray-400)",
	"var(--color-gray-500)",
	"var(--color-gray-600)",
	"var(--color-gray-700)",
	"var(--color-gray-800)",
	"var(--color-gray-900)",
];

const MENU = (
	<>
		<PopoverItem label="Duplicate" onSelect={fn()} />
		<PopoverDivider />
		<PopoverItem label="Delete system" tone="danger" onSelect={fn()} />
	</>
);

/** @type {import('@storybook/react-vite').Meta<typeof SystemCard>} */
const meta = {
	title: "Components/SystemCard",
	component: SystemCard,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Summary card for a design system. The preview shows the color ramp and type specimen, or an empty palette. The title uses `--typo-heading-4` and `--color-text-primary`. Status, version and date sit under the name. Favorite and the overflow menu stay above the card hit target. The menu opens a Popover. Hover uses `--color-border-hover` and `--shadow-sm`. Keyboard focus draws the square outline with corner marks. Loading replaces the card with skeleton blocks and a narrow shine.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		title: { control: "text" },
		preview: {
			control: "select",
			options: ["palette", "empty"],
		},
		typeSpecimen: { control: "text" },
		fonts: { control: "text" },
		emptyLabel: { control: "text" },
		badge: { control: "text" },
		badgeStatus: {
			control: "select",
			options: ["neutral", "brand", "success", "error", "info"],
		},
		version: { control: "text" },
		timestamp: { control: "text" },
		favorite: { control: "boolean" },
		showFavorite: { control: "boolean" },
		showMenu: { control: "boolean" },
		showStatus: { control: "boolean" },
		showVersion: { control: "boolean" },
		showDate: { control: "boolean" },
		disabled: { control: "boolean" },
		loading: { control: "boolean" },
		href: { control: "text" },
		external: { control: "boolean" },
		palette: { table: { disable: true } },
		menu: { table: { disable: true } },
		menuDefaultOpen: { table: { disable: true } },
		defaultFavorite: { table: { disable: true } },
		onFavoriteChange: { table: { disable: true } },
		onClick: { table: { disable: true } },
		className: { table: { disable: true } },
		target: { table: { disable: true } },
		rel: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
	},
	args: {
		title: "Bravo",
		palette: PALETTE,
		preview: "palette",
		typeSpecimen: "Ag",
		fonts: "Domine, Asap, IBM Plex Mono",
		badge: "Draft",
		badgeStatus: "neutral",
		version: "v0.1.0",
		timestamp: "7 days ago",
		showFavorite: true,
		showMenu: true,
		showStatus: true,
		showVersion: true,
		showDate: true,
		disabled: false,
		loading: false,
		href: "#system",
		external: false,
		menu: MENU,
		onFavoriteChange: fn(),
		onClick: fn(),
	},
	decorators: [
		(Story) => (
			<div style={{ width: "min(100vw - 2rem, 360px)" }}>
				<Story />
			</div>
		),
	],
};

export default meta;

export const Default = {};

export const Hover = {
	args: {
		className: "system-card--hover",
	},
};

export const Focus = {
	args: {
		className: "system-card--focus",
	},
	play: async ({ canvasElement }) => {
		const hit = canvasElement.querySelector(".system-card__hit");
		if (hit instanceof HTMLElement) hit.focus({ focusVisible: true });
	},
};

export const Favorited = {
	args: {
		defaultFavorite: true,
	},
};

export const Menu = {
	args: {
		menuDefaultOpen: true,
	},
	decorators: [
		(Story) => (
			<div
				style={{
					width: "min(100vw - 2rem, 360px)",
					paddingBottom: "var(--spacing-8xl)",
				}}
			>
				<Story />
			</div>
		),
	],
};

export const Empty = {
	args: {
		title: "Untitled",
		preview: "empty",
		palette: [],
		badge: "Draft",
		version: "",
		timestamp: "",
	},
};

export const Disabled = {
	args: {
		disabled: true,
		href: undefined,
	},
};

export const Loading = {
	args: {
		loading: true,
		href: undefined,
	},
};

export const Clickable = {
	args: {
		href: "#system",
	},
};
