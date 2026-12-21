import { useState } from "react";
import { fn } from "storybook/test";
import { Toggle } from "./index.js";

/** @type {import('@storybook/react-vite').Meta<typeof Toggle>} */
const meta = {
	title: "Components/Toggle",
	component: Toggle,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		appearance: {
			control: "select",
			options: ["icon", "outlined"],
		},
		pressed: { control: "boolean" },
		label: { control: "text" },
		disabled: { control: "boolean" },
		icon: {
			control: "select",
			options: ["/icons/icon-star.svg"],
			description:
				"Outline icon. Pressed resolves to the `-fill` pair (e.g. icon-star-fill.svg).",
		},
		iconFill: { table: { disable: true } },
		onPressedChange: { table: { disable: true } },
		onClick: { table: { disable: true } },
		className: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
	},
	args: {
		onPressedChange: fn(),
		appearance: "icon",
		pressed: false,
		label: "Favourites",
		disabled: false,
		icon: "/icons/icon-star.svg",
		"aria-label": "Favourite",
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof Toggle>} args
 */
function ControlledToggle(args) {
	const [pressed, setPressed] = useState(Boolean(args.pressed));

	return (
		<Toggle
			{...args}
			pressed={pressed}
			onPressedChange={(next) => {
				setPressed(next);
				args.onPressedChange?.(next);
			}}
		/>
	);
}

export const Icon = {
	render: (args) => <ControlledToggle {...args} />,
};

export const IconPressed = {
	args: {
		pressed: true,
	},
	render: (args) => <ControlledToggle {...args} />,
};

export const Outlined = {
	args: {
		appearance: "outlined",
		label: "Favourites",
		"aria-label": "Favourites",
	},
	render: (args) => <ControlledToggle {...args} />,
};

export const OutlinedPressed = {
	args: {
		appearance: "outlined",
		label: "Favourites",
		pressed: true,
		"aria-label": "Favourites",
	},
	render: (args) => <ControlledToggle {...args} />,
};

export const Disabled = {
	args: {
		appearance: "outlined",
		label: "Favourites",
		disabled: true,
	},
	render: (args) => <ControlledToggle {...args} />,
};
