import { Badge } from "./index.js";

/** @type {import('@storybook/react-vite').Meta<typeof Badge>} */
const meta = {
	title: "Components/Badge",
	component: Badge,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		tone: {
			control: "select",
			options: ["neutral", "info", "success", "danger"],
			description: "Status or category color",
		},
		appearance: {
			control: "select",
			options: ["subtle", "solid"],
			description: "Fill strength",
		},
		size: {
			control: "select",
			options: ["small", "medium"],
			description: "Compact or default",
		},
		label: {
			control: "text",
			description: "Visible status or category text",
		},
		className: { table: { disable: true } },
	},
	args: {
		label: "In progress",
		tone: "neutral",
		appearance: "subtle",
		size: "medium",
	},
};

export default meta;

export const Neutral = {};

export const Info = {
	args: {
		tone: "info",
		label: "Info",
	},
};

export const Success = {
	args: {
		tone: "success",
		label: "Complete",
	},
};

export const Danger = {
	args: {
		tone: "danger",
		label: "Failed",
	},
};

export const Solid = {
	args: {
		appearance: "solid",
		tone: "info",
		label: "Beta",
	},
};

export const Small = {
	args: {
		size: "small",
		tone: "success",
		label: "New",
	},
};

export const AllTones = {
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: "var(--spacing-sm)",
			}}
		>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-xs)" }}>
				<Badge {...args} appearance="subtle" tone="neutral" label="Neutral" />
				<Badge {...args} appearance="subtle" tone="info" label="Info" />
				<Badge {...args} appearance="subtle" tone="success" label="Success" />
				<Badge {...args} appearance="subtle" tone="danger" label="Danger" />
			</div>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-xs)" }}>
				<Badge {...args} appearance="solid" tone="neutral" label="Neutral" />
				<Badge {...args} appearance="solid" tone="info" label="Info" />
				<Badge {...args} appearance="solid" tone="success" label="Success" />
				<Badge {...args} appearance="solid" tone="danger" label="Danger" />
			</div>
		</div>
	),
};
