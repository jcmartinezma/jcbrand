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
		color: "var(--color-bg-data-1)",
	},
	{
		value: "green",
		label: "Green",
		color: "var(--color-bg-data-2)",
	},
	{
		value: "red",
		label: "Red",
		color: "var(--color-bg-data-3)",
	},
	{
		value: "gray",
		label: "Gray",
		color: "var(--color-bg-data-4)",
	},
];

const MANY_OPTIONS = [
	"Open",
	"Rename",
	"Duplicate",
	"Move",
	"Export",
	"Share",
	"Archive",
];

/** @type {import('@storybook/react-vite').Meta<typeof Popover>} */
const meta = {
	title: "Components/Popover",
	component: Popover,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Menu surface from the JCBrand Popover. The panel uses `--color-bg-raised`, `--color-border-tertiary`, `--radius-md` and `--shadow-xl`. Items are 36px rows in `--typo-body-small`. Hover and keyboard focus wash the row with `--color-bg-highlight`. Destructive actions use `--color-text-error`. A divider separates groups. The panel grows with the number of options.",
			},
		},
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
			<PopoverDivider />
			<PopoverItem label="Delete system" tone="danger" onSelect={fn()} />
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
function ManyOptionsExample(args) {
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
			{MANY_OPTIONS.map((label) => (
				<PopoverItem key={label} label={label} onSelect={fn()} />
			))}
			<PopoverDivider />
			<PopoverItem label="Delete system" tone="danger" onSelect={fn()} />
		</Popover>
	);
}

export const ManyOptions = {
	name: "Many options",
	args: {
		defaultOpen: true,
		"aria-label": "System options",
	},
	render: (args) => <ManyOptionsExample {...args} />,
};

/**
 * @param {import("react").ComponentProps<typeof Popover>} args
 */
function WithIconsExample(args) {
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
			<PopoverItem
				label="Duplicate"
				icon="/icons/icon-copy.svg"
				onSelect={fn()}
			/>
			<PopoverItem label="Rename" icon="/icons/icon-edit.svg" onSelect={fn()} />
			<PopoverDivider />
			<PopoverItem
				label="Delete system"
				tone="danger"
				icon="/icons/icon-trash.svg"
				onSelect={fn()}
			/>
		</Popover>
	);
}

export const WithIcons = {
	name: "With icons",
	args: {
		defaultOpen: true,
	},
	render: (args) => <WithIconsExample {...args} />,
};

/**
 * @param {import("react").ComponentProps<typeof Popover>} args
 */
function StatesExample(args) {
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
			<PopoverItem label="Rename" disabled onSelect={fn()} />
			<PopoverDivider />
			<PopoverItem label="Delete system" tone="danger" onSelect={fn()} />
			<PopoverItem
				label="Delete permanently"
				tone="danger"
				disabled
				onSelect={fn()}
			/>
		</Popover>
	);
}

export const States = {
	args: {
		defaultOpen: true,
	},
	render: (args) => <StatesExample {...args} />,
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
			<div style={{ paddingTop: "var(--spacing-8xl)" }}>
				<Story />
			</div>
		),
	],
	render: (args) => <MenuExample {...args} />,
};
