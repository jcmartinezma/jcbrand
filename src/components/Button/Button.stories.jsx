import { fn } from "storybook/test";
import { Button } from "./index.js";

const ICON_OPTIONS = [
	"/icons/icon-arrow-left.svg",
	"/icons/icon-arrow-right.svg",
	"/icons/icon-arrow-up-right.svg",
		"/icons/icon-close.svg",
	"/icons/icon-home.svg",
	"/icons/icon-more.svg",
];

/** @type {import('@storybook/react-vite').Meta<typeof Button>} */
const meta = {
	title: "Components/Button",
	component: Button,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		role: {
			control: "select",
			options: ["primary", "secondary", "ghost", "danger"],
			description: "Visual emphasis of the control",
		},
		size: {
			control: "select",
			options: ["medium", "small"],
			description: "Control size",
		},
		label: {
			control: "text",
			description: "Visible label; accessible name for icon-only",
		},
		leadingIcon: { control: "boolean" },
		iconOnly: { control: "boolean" },
		disabled: { control: "boolean" },
		icon: {
			control: "select",
			options: ICON_OPTIONS,
		},
		href: { control: "text" },
		type: {
			control: "select",
			options: ["button", "submit", "reset"],
		},
		className: { table: { disable: true } },
		target: { table: { disable: true } },
		rel: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
		onClick: { table: { disable: true } },
	},
	args: {
		onClick: fn(),
		role: "primary",
		size: "medium",
		label: "Button",
		leadingIcon: false,
		iconOnly: false,
		disabled: false,
		icon: "/icons/icon-arrow-right.svg",
	},
};

export default meta;

export const Primary = {};

export const Secondary = {
	args: {
		role: "secondary",
		label: "Learn more",
	},
};

export const WithLeadingIcon = {
	args: {
		label: "Back",
		leadingIcon: true,
		icon: "/icons/icon-arrow-left.svg",
		role: "secondary",
	},
};

export const WithTrailingIcon = {
	name: "With icon (default trailing)",
	args: {
		label: "Continue",
		leadingIcon: true,
		icon: "/icons/icon-arrow-right.svg",
	},
};

export const IconOnly = {
	args: {
		label: "Go forward",
		iconOnly: true,
		icon: "/icons/icon-arrow-right.svg",
	},
};

export const IconOnlySecondary = {
	args: {
		label: "Go back",
		role: "secondary",
		iconOnly: true,
		icon: "/icons/icon-arrow-left.svg",
	},
};

export const Ghost = {
	args: {
		role: "ghost",
		label: "Close",
		icon: "/icons/icon-close.svg",
	},
};

export const Small = {
	args: {
		size: "small",
		label: "Small",
	},
};

export const SmallIconOnly = {
	args: {
		size: "small",
		iconOnly: true,
		label: "More options",
		icon: "/icons/icon-more.svg",
	},
};

export const Danger = {
	args: {
		role: "danger",
		label: "Delete",
	},
};

export const DangerWithIcon = {
	args: {
		role: "danger",
		label: "Delete",
		leadingIcon: true,
		icon: "/icons/icon-close.svg",
	},
};

export const DangerDisabled = {
	args: {
		role: "danger",
		label: "Delete",
		disabled: true,
	},
};

export const Disabled = {
	args: {
		disabled: true,
		label: "Unavailable",
	},
};

export const FocusRing = {
	args: {
		label: "Tab to focus",
	},
	parameters: {
		docs: {
			description: {
				story:
					"Use keyboard focus to see the token-backed focus ring (`--color-outline`).",
			},
		},
	},
	play: async ({ canvasElement }) => {
		const button = canvasElement.querySelector("button");
		button?.focus();
	},
};

export const AllRoles = {
	args: {
		leadingIcon: false,
		iconOnly: false,
		disabled: false,
	},
	render: (args) => (
		<div style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap", alignItems: "center" }}>
			<Button {...args} role="primary" label="Primary" />
			<Button {...args} role="secondary" label="Secondary" />
			<Button {...args} role="danger" label="Danger" />
			<Button {...args} role="primary" label="With icon" leadingIcon icon="/icons/icon-arrow-right.svg" />
			<Button {...args} role="primary" label="Icon only" iconOnly icon="/icons/icon-arrow-right.svg" />
			<Button {...args} role="ghost" label="Ghost" icon="/icons/icon-close.svg" />
			<Button {...args} size="small" role="primary" label="Small" />
			<Button {...args} size="small" role="primary" iconOnly label="More" icon="/icons/icon-more.svg" />
			<Button {...args} role="primary" label="Disabled" disabled />
			<Button {...args} role="danger" label="Danger disabled" disabled />
		</div>
	),
};
