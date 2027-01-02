import { useState } from "react";
import { fn } from "storybook/test";
import { SegmentedControl } from "./index.js";

const FILTERS = [
	{ value: "all", label: "All" },
	{ value: "drafts", label: "Drafts" },
	{ value: "favorites", label: "Favorites" },
	{ value: "archived", label: "Archived" },
	{ value: "shared", label: "Shared" },
];

const ICON_FILTERS = [
	{ value: "all", label: "All", icon: "/icons/icon-star.svg" },
	{ value: "drafts", label: "Drafts", icon: "/icons/icon-edit.svg" },
	{ value: "favorites", label: "Favorites", icon: "/icons/icon-star.svg" },
	{ value: "archived", label: "Archived", icon: "/icons/icon-lock.svg" },
	{ value: "shared", label: "Shared", icon: "/icons/icon-link.svg" },
];

/** @type {import('@storybook/react-vite').Meta<typeof SegmentedControl>} */
const meta = {
	title: "Components/SegmentedControl",
	component: SegmentedControl,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Single-selection control from the JCBrand Segmented Control set. Sizes are small (32) and medium (40). The selected segment uses `--color-bg-inverse`, `--color-text-on-inverse` and `--shadow-xs`. Hover and keyboard focus on an idle segment use `--color-bg-canvas` and `--color-text-primary`. Keyboard focus draws the square outline with corner marks.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		size: {
			control: "select",
			options: ["small", "medium"],
			description: "Small uses `--spacing-2xl`. Medium uses `--spacing-3xl`.",
		},
		showLabel: {
			control: "boolean",
			description: "Shows the segment label. Turn it off for icon-only segments.",
		},
		showLeadingIcon: {
			control: "boolean",
			description: "Shows the leading icon. Off by default.",
		},
		disabled: { control: "boolean" },
		value: { control: "text" },
		defaultValue: { control: "text" },
		icon: {
			control: "select",
			options: [
				"/icons/icon-star.svg",
				"/icons/icon-edit.svg",
				"/icons/icon-lock.svg",
				"/icons/icon-link.svg",
				"/icons/icon-filter.svg",
			],
		},
		options: { control: "object" },
		onValueChange: { table: { disable: true } },
		className: { table: { disable: true } },
		id: { table: { disable: true } },
		"aria-label": { control: "text" },
	},
	args: {
		onValueChange: fn(),
		size: "small",
		showLabel: true,
		showLeadingIcon: false,
		disabled: false,
		icon: "/icons/icon-star.svg",
		defaultValue: "all",
		"aria-label": "Filter",
		options: FILTERS.slice(0, 2),
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof SegmentedControl>} args
 */
function ControlledSegmentedControl(args) {
	const [value, setValue] = useState(args.value ?? args.defaultValue ?? "all");

	return (
		<SegmentedControl
			{...args}
			value={value}
			onValueChange={(next) => {
				setValue(next);
				args.onValueChange?.(next);
			}}
		/>
	);
}

export const Small = {
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const Medium = {
	args: {
		size: "medium",
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const ThreeSegments = {
	args: {
		options: FILTERS.slice(0, 3),
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const FourSegments = {
	args: {
		options: FILTERS.slice(0, 4),
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const FiveSegments = {
	args: {
		options: FILTERS,
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const LeadingIcon = {
	args: {
		showLeadingIcon: true,
		options: ICON_FILTERS.slice(0, 3),
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const IconOnly = {
	args: {
		showLabel: false,
		showLeadingIcon: true,
		options: ICON_FILTERS.slice(0, 3),
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const Disabled = {
	args: {
		disabled: true,
		options: FILTERS.slice(0, 3),
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
};

export const FocusRing = {
	args: {
		options: FILTERS.slice(0, 3),
	},
	parameters: {
		docs: {
			description: {
				story: "Keyboard focus draws a square outline with corner marks outside the focused segment.",
			},
		},
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
	play: async ({ canvasElement }) => {
		const item = canvasElement.querySelector('[role="radio"][aria-checked="true"]');
		item?.focus({ focusVisible: true });
	},
};

export const AllSizes = {
	parameters: {
		layout: "padded",
	},
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: "var(--spacing-xl)",
			}}
		>
			{["small", "medium"].map((size) => (
				<div
					key={size}
					style={{
						display: "flex",
						flexWrap: "wrap",
						gap: "var(--spacing-lg)",
						alignItems: "center",
					}}
				>
					{[2, 3, 4, 5].map((count) => (
						<ControlledSegmentedControl
							{...args}
							key={`${size}-${count}`}
							size={size}
							options={FILTERS.slice(0, count)}
							aria-label={`${size} ${count} segments`}
						/>
					))}
				</div>
			))}
		</div>
	),
};
