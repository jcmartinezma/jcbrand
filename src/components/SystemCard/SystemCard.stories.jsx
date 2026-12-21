import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import {
	Popover,
	PopoverDivider,
	PopoverItem,
	PopoverLabel,
	PopoverSection,
	PopoverSwatchGroup,
} from "../Popover";
import { Toggle } from "../Toggle";
import { SystemCard } from "./index.js";

const PREVIEW_IMAGE =
	"data:image/svg+xml," +
	encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400" fill="none">
  <rect width="640" height="400" fill="#2B2B2B"/>
  <text x="320" y="200" text-anchor="middle" dominant-baseline="middle" fill="#EFEFEF" font-family="system-ui, sans-serif" font-size="28">Preview image</text>
</svg>`);

const SWATCH_OPTIONS = [
	{ value: "none", label: "None", none: true },
	{
		value: "blue",
		label: "Blue",
		color: "var(--color-bg-data-base-idle-1)",
	},
	{
		value: "green",
		label: "Green",
		color: "var(--color-bg-data-base-idle-2)",
	},
	{
		value: "red",
		label: "Red",
		color: "var(--color-bg-data-base-idle-3)",
	},
	{
		value: "gray",
		label: "Gray",
		color: "var(--color-bg-data-base-idle-4)",
	},
];

/**
 * @param {string} value
 */
function accentFromSwatch(value) {
	const option = SWATCH_OPTIONS.find((item) => item.value === value);
	return option?.color ?? "";
}

/** @type {import('@storybook/react-vite').Meta<typeof SystemCard>} */
const meta = {
	title: "Components/SystemCard",
	component: SystemCard,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		title: { control: "text" },
		eyebrow: { control: "text" },
		image: { control: "text" },
		imageAlt: { control: "text" },
		badge: { control: "text" },
		badgeTone: {
			control: "select",
			options: ["neutral", "info", "success", "danger"],
		},
		badgeAppearance: {
			control: "select",
			options: ["subtle", "solid"],
		},
		version: { control: "text" },
		timestamp: { control: "text" },
		accent: { control: "text" },
		href: { control: "text" },
		external: { control: "boolean" },
		eyebrowIcon: { table: { disable: true } },
		media: { table: { disable: true } },
		mediaActions: { table: { disable: true } },
		meta: { table: { disable: true } },
		actions: { table: { disable: true } },
		children: { table: { disable: true } },
		onClick: { table: { disable: true } },
		className: { table: { disable: true } },
		target: { table: { disable: true } },
		rel: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
	},
	args: {
		title: "New system",
		eyebrow: "Futura",
		image: PREVIEW_IMAGE,
		imageAlt: "System preview",
		badge: "Draft",
		badgeTone: "neutral",
		badgeAppearance: "subtle",
		version: "v0.1.0",
		timestamp: "18 d ago",
		accent: "",
		href: "",
		external: false,
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof SystemCard>} args
 */
function SystemCardDemo(args) {
	const [favourite, setFavourite] = useState(false);
	const [color, setColor] = useState(() => {
		if (!args.accent) return "none";
		const match = SWATCH_OPTIONS.find((item) => item.color === args.accent);
		return match?.value ?? "none";
	});
	const accent = accentFromSwatch(color) || args.accent;

	return (
		<SystemCard
			{...args}
			accent={accent}
			eyebrowIcon={<span style={{ font: "var(--typo-caption)" }}>Ag</span>}
			mediaActions={
				<Popover
					align="end"
					trigger={
						<Button
							role="primary"
							size="small"
							iconOnly
							label="More options"
							icon="/icons/icon-more.svg"
						/>
					}
				>
					<PopoverSection>
						<PopoverLabel>Color</PopoverLabel>
						<PopoverSwatchGroup
							options={SWATCH_OPTIONS}
							value={color}
							onChange={setColor}
						/>
					</PopoverSection>
					<PopoverDivider />
					<PopoverItem label="Duplicate" onSelect={fn()} />
					<PopoverItem label="Delete system" tone="danger" onSelect={fn()} />
				</Popover>
			}
			actions={
				<Toggle
					appearance="icon"
					pressed={favourite}
					onPressedChange={setFavourite}
					icon="/icons/icon-star.svg"
					aria-label="Favourite"
				/>
			}
		/>
	);
}

export const Default = {
	name: "Static",
	render: (args) => <SystemCardDemo {...args} href={undefined} onClick={undefined} />,
};

export const WithAccent = {
	args: {
		accent: "var(--color-bg-data-base-idle-1)",
	},
	render: (args) => <SystemCardDemo {...args} href={undefined} onClick={undefined} />,
};

export const Clickable = {
	args: {
		href: "#system",
	},
	render: (args) => <SystemCardDemo {...args} />,
};

export const WithClickHandler = {
	args: {
		onClick: fn(),
	},
	render: (args) => (
		<SystemCardDemo {...args} href={undefined} onClick={args.onClick} />
	),
};

export const WithoutMediaActions = {
	render: (args) => {
		const [favourite, setFavourite] = useState(false);

		return (
			<SystemCard
				{...args}
				href={undefined}
				eyebrowIcon={<span style={{ font: "var(--typo-caption)" }}>Ag</span>}
				mediaActions={undefined}
				actions={
					<Toggle
						appearance="icon"
						pressed={favourite}
						onPressedChange={setFavourite}
						icon="/icons/icon-star.svg"
						aria-label="Favourite"
					/>
				}
			/>
		);
	},
};

export const StaticMinimal = {
	args: {
		title: "Untitled",
		eyebrow: "",
		image: "",
		badge: "Draft",
		version: "",
		timestamp: "",
		href: "",
	},
	render: (args) => <SystemCard {...args} href={undefined} />,
};
