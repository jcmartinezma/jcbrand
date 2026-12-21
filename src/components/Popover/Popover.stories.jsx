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
} from "./index.js";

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

/** @type {import('@storybook/react-vite').Meta<typeof Popover>} */
const meta = {
	title: "Components/Popover",
	component: Popover,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		align: {
			control: "select",
			options: ["start", "center", "end"],
		},
		side: {
			control: "select",
			options: ["bottom", "top"],
		},
		open: { control: "boolean" },
		defaultOpen: { control: "boolean" },
		"aria-label": { control: "text" },
		trigger: { table: { disable: true } },
		children: { table: { disable: true } },
		onOpenChange: { table: { disable: true } },
		className: { table: { disable: true } },
	},
	args: {
		onOpenChange: fn(),
		align: "start",
		side: "bottom",
		defaultOpen: true,
		"aria-label": "System options",
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof Popover>} args
 */
function MenuExample(args) {
	return (
		<Popover
			{...args}
			trigger={
				<Button
					role="primary"
					iconOnly
					label="More options"
					icon="/icons/icon-more.svg"
				/>
			}
		>
			<PopoverItem label="Duplicate" onSelect={fn()} />
			<PopoverItem label="Rename" onSelect={fn()} />
			<PopoverDivider />
			<PopoverItem label="Delete" tone="danger" onSelect={fn()} />
		</Popover>
	);
}

export const Menu = {
	args: {
		defaultOpen: true,
	},
	render: (args) => <MenuExample {...args} />,
};

/**
 * @param {import("react").ComponentProps<typeof Popover>} args
 */
function WithColorOptionsExample(args) {
	const [color, setColor] = useState("none");

	return (
		<Popover
			{...args}
			trigger={
				<Button
					role="primary"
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
	);
}

export const WithColorOptions = {
	name: "With color options",
	args: {
		defaultOpen: true,
		"aria-label": "System options",
	},
	render: (args) => <WithColorOptionsExample {...args} />,
};

export const Closed = {
	args: {
		defaultOpen: false,
	},
	render: (args) => <MenuExample {...args} />,
};

export const AlignEnd = {
	args: {
		align: "end",
		defaultOpen: true,
	},
	render: (args) => <MenuExample {...args} />,
};

export const SideTop = {
	args: {
		side: "top",
		defaultOpen: true,
	},
	decorators: [
		(Story) => (
			<div style={{ paddingTop: "var(--spacing-2xl)" }}>
				<Story />
			</div>
		),
	],
	render: (args) => <MenuExample {...args} />,
};
