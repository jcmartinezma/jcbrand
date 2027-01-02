import { Badge } from "./index.js";

const ICON_OPTIONS = [
	"/icons/icon-check.svg",
	"/icons/icon-info.svg",
	"/icons/icon-warning.svg",
	"/icons/icon-star.svg",
];

const STATUSES = ["neutral", "brand", "success", "error", "info"];

/** @type {import('@storybook/react-vite').Meta<typeof Badge>} */
const meta = {
	title: "Components/Badge",
	component: Badge,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Status label from the JCBrand Badge set. Statuses are neutral, brand, success, error and info. The leading icon is optional and off by default.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		status: {
			control: "select",
			options: STATUSES,
			description: "Status color. Neutral is the default.",
		},
		label: {
			control: "text",
			description: "Visible status text",
		},
		leadingIcon: {
			control: "boolean",
			description: "Shows the icon before the label.",
		},
		icon: {
			control: "select",
			options: ICON_OPTIONS,
		},
		className: { table: { disable: true } },
	},
	args: {
		label: "Neutral",
		status: "neutral",
		leadingIcon: false,
		icon: "/icons/icon-check.svg",
	},
};

export default meta;

export const Neutral = {};

export const Brand = {
	args: {
		status: "brand",
		label: "Brand",
	},
};

export const Success = {
	args: {
		status: "success",
		label: "Success",
	},
};

export const Error = {
	args: {
		status: "error",
		label: "Error",
	},
};

export const Info = {
	args: {
		status: "info",
		label: "Info",
	},
};

export const LeadingIcon = {
	args: {
		status: "success",
		label: "Success",
		leadingIcon: true,
	},
};

export const AllStatuses = {
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "flex-start",
				gap: "var(--spacing-sm)",
			}}
		>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-xs)" }}>
				<Badge {...args} status="neutral" label="Neutral" leadingIcon={false} />
				<Badge {...args} status="brand" label="Brand" leadingIcon={false} />
				<Badge {...args} status="success" label="Success" leadingIcon={false} />
				<Badge {...args} status="error" label="Error" leadingIcon={false} />
				<Badge {...args} status="info" label="Info" leadingIcon={false} />
			</div>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-xs)" }}>
				<Badge {...args} status="neutral" label="Neutral" leadingIcon />
				<Badge {...args} status="brand" label="Brand" leadingIcon />
				<Badge {...args} status="success" label="Success" leadingIcon />
				<Badge {...args} status="error" label="Error" leadingIcon />
				<Badge {...args} status="info" label="Info" leadingIcon />
			</div>
		</div>
	),
};
