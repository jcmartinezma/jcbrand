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

const ROLES = ["brand", "primary", "secondary", "tertiary", "danger"];

/** @type {import('@storybook/react-vite').Meta<typeof Button>} */
const meta = {
	title: "Components/Button",
	component: Button,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Action control from the JCBrand Button set. Roles are brand, primary, secondary, tertiary and danger. Sizes are medium (40) and small (32). The leading icon is optional. Icon-only buttons need a label for the accessible name.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		role: {
			control: "select",
			options: ROLES,
			description: "Visual role. Brand is the default.",
		},
		size: {
			control: "select",
			options: ["medium", "small"],
			description: "Medium uses `--spacing-3xl`. Small uses `--spacing-2xl`.",
		},
		label: {
			control: "text",
			description: "Visible label. Icon-only buttons use it as the accessible name.",
		},
		leadingIcon: {
			control: "boolean",
			description: "Shows the icon before the label. The Figma default instance shows it.",
		},
		iconOnly: {
			control: "boolean",
			description: "Hides the label and keeps a square control.",
		},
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
		role: "brand",
		size: "medium",
		label: "Button",
		leadingIcon: true,
		iconOnly: false,
		disabled: false,
		icon: "/icons/icon-arrow-left.svg",
	},
};

export default meta;

export const Brand = {};

export const Primary = {
	args: {
		role: "primary",
	},
};

export const Secondary = {
	args: {
		role: "secondary",
	},
};

export const Tertiary = {
	args: {
		role: "tertiary",
	},
};

export const Danger = {
	args: {
		role: "danger",
		label: "Delete",
	},
};

export const WithoutIcon = {
	args: {
		leadingIcon: false,
	},
};

export const IconOnly = {
	args: {
		label: "Go back",
		iconOnly: true,
	},
};

export const Small = {
	args: {
		size: "small",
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

export const Disabled = {
	args: {
		disabled: true,
	},
};

export const FocusRing = {
	args: {
		label: "Tab to focus",
	},
	parameters: {
		docs: {
			description: {
				story: "Keyboard focus draws a square outline with corner marks outside the control.",
			},
		},
	},
	play: async ({ canvasElement }) => {
		const button = canvasElement.querySelector("button");
		button?.focus({ focusVisible: true });
	},
};

export const AllRoles = {
	parameters: {
		layout: "padded",
	},
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: "var(--spacing-md)",
			}}
		>
			{["medium", "small"].map((size) => (
				<div
					key={size}
					style={{
						display: "flex",
						flexWrap: "wrap",
						gap: "var(--spacing-sm)",
						alignItems: "center",
					}}
				>
					{ROLES.map((role) => (
						<Button
							{...args}
							key={`${size}-${role}`}
							role={role}
							size={size}
							label={role}
						/>
					))}
					{ROLES.map((role) => (
						<Button
							{...args}
							key={`${size}-${role}-icon`}
							role={role}
							size={size}
							iconOnly
							label={role}
						/>
					))}
				</div>
			))}
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					gap: "var(--spacing-sm)",
					alignItems: "center",
				}}
			>
				{ROLES.map((role) => (
					<Button
						{...args}
						key={`${role}-disabled`}
						role={role}
						label={role}
						disabled
					/>
				))}
			</div>
		</div>
	),
};
