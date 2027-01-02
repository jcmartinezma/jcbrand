import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Snackbar } from "./index.js";

const STATUSES = ["neutral", "success", "warning", "error", "info"];

const ICON_OPTIONS = [
	"",
	"/icons/icon-info.svg",
	"/icons/icon-check.svg",
	"/icons/icon-warning.svg",
	"/icons/icon-close.svg",
];

/** @type {import('@storybook/react-vite').Meta<typeof Snackbar>} */
const meta = {
	title: "Components/Snackbar",
	component: Snackbar,
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"Compact floating feedback from the JCBrand Snackbar set. Statuses are neutral, success, warning, error and info. Each status has its own icon. Description and close are optional.",
			},
		},
	},
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div
				style={{
					position: "relative",
					minHeight: "360px",
					padding: "var(--spacing-xl)",
					background: "var(--color-bg-canvas)",
					color: "var(--color-text-primary)",
					font: "var(--typo-body)",
				}}
			>
				<Story />
			</div>
		),
	],
	argTypes: {
		open: { control: "boolean" },
		message: { control: "text" },
		description: { control: "text" },
		status: {
			control: "select",
			options: STATUSES,
			description: "Status icon and color. Neutral is the default.",
		},
		showIcon: { control: "boolean" },
		icon: {
			control: "select",
			options: ICON_OPTIONS,
			description: "Optional icon. Empty uses the status icon.",
		},
		showClose: { control: "boolean" },
		closeLabel: { control: "text" },
		role: {
			control: "select",
			options: ["status", "alert"],
		},
		inline: { table: { disable: true } },
		className: { table: { disable: true } },
		onClose: { table: { disable: true } },
	},
	args: {
		open: true,
		message: "System duplicated",
		description: "",
		status: "neutral",
		showIcon: true,
		icon: "",
		showClose: true,
		closeLabel: "Close",
		onClose: fn(),
	},
};

export default meta;

export const Neutral = {};

export const Success = {
	args: {
		status: "success",
	},
};

export const Warning = {
	args: {
		status: "warning",
	},
};

export const Error = {
	args: {
		status: "error",
	},
};

export const Info = {
	args: {
		status: "info",
	},
};

export const WithDescription = {
	args: {
		description: "The copy is saved as a draft.",
	},
};

export const WithoutIcon = {
	args: {
		showIcon: false,
	},
};

export const WithoutClose = {
	args: {
		showClose: false,
	},
};

export const AllStatuses = {
	parameters: {
		layout: "centered",
	},
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "flex-start",
				gap: "var(--spacing-md)",
			}}
		>
			{STATUSES.map((status) => (
				<Snackbar
					key={status}
					{...args}
					inline
					open
					status={status}
					message="System duplicated"
				/>
			))}
		</div>
	),
};

/**
 * @param {import("react").ComponentProps<typeof Snackbar>} args
 */
function InteractiveDemo(args) {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button
				role="primary"
				label={open ? "Hide snackbar" : "Show snackbar"}
				onClick={() => setOpen((value) => !value)}
			/>
			<Snackbar
				{...args}
				open={open}
				onClose={() => {
					args.onClose?.();
					setOpen(false);
				}}
			/>
		</>
	);
}

export const Interactive = {
	args: {
		open: false,
		message: "System duplicated",
		status: "success",
	},
	render: (args) => <InteractiveDemo {...args} />,
};
