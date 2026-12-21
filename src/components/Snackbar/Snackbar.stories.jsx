import { useState } from "react";
import { Button } from "../Button";
import { Snackbar } from "./index.js";

/** @type {import('@storybook/react-vite').Meta<typeof Snackbar>} */
const meta = {
	title: "Components/Snackbar",
	component: Snackbar,
	parameters: {
		layout: "fullscreen",
	},
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div
				style={{
					position: "relative",
					minHeight: "360px",
					padding: "var(--spacing-xl)",
					background: "var(--color-bg-surface-canvas)",
					color: "var(--color-text-neutral-base-idle-strong)",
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
		icon: {
			control: "select",
			options: ["", "/icons/icon-star.svg", "/icons/icon-home.svg"],
			description: "Optional leading icon",
		},
		role: {
			control: "select",
			options: ["status", "alert"],
		},
		className: { table: { disable: true } },
	},
	args: {
		open: true,
		message: "Changes saved",
		icon: "",
		role: "status",
	},
};

export default meta;

export const Default = {};

export const WithIcon = {
	args: {
		message: "Added to favourites",
		icon: "/icons/icon-star.svg",
	},
};

export const Alert = {
	args: {
		message: "Connection lost. Trying again…",
		icon: "/icons/icon-motion.svg",
		role: "alert",
	},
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
			<Snackbar {...args} open={open} />
		</>
	);
}

export const Interactive = {
	args: {
		open: false,
		message: "Link copied to clipboard",
		icon: "/icons/icon-arrow-up-right.svg",
	},
	render: (args) => <InteractiveDemo {...args} />,
};
