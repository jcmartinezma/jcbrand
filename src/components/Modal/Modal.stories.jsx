import { useState } from "react";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Modal } from "./index.js";
import zIndexSvg from "./assets/_Whatisnew - Z-index.svg?raw";
import opacitySvg from "./assets/_Whatisnew - Opacity.svg?raw";

const DEFAULT_DESCRIPTION =
	"In a world where creativity knows no bounds, the possibilities are endless. Imagine a place where ideas flow like a river, and innovation is the heartbeat of progress. Here, every thought is a stepping stone towards something greater, and every challenge is an opportunity waiting to be seized.\n\nAs the sun rises on this vibrant landscape, the air buzzes with excitement. People from all walks of life come together, sharing their visions and dreams. Collaboration is the key that unlocks the door to success, and together, they forge a future filled with promise and potential.";

/**
 * Inlined so the illustration tokens follow the active theme.
 * @param {string} svg
 */
function illustration(svg) {
	return (
		<div
			className="modal__image"
			aria-hidden="true"
			dangerouslySetInnerHTML={{ __html: svg }}
		/>
	);
}

/**
 * @param {{ label?: string, children: (api: { open: boolean, setOpen: (open: boolean) => void }) => import("react").ReactNode }} props
 */
function ModalTrigger({ label = "Open modal", children }) {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button label={label} onClick={() => setOpen(true)} />
			{children({ open, setOpen })}
		</>
	);
}

/** @type {import('@storybook/react-vite').Meta<typeof Modal>} */
const meta = {
	title: "Components/Modal",
	component: Modal,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Dialog from the JCBrand Modal set. Default is the confirm layout. Feature is the What's new layout, with a media band and step dots. The close control is a tertiary icon button. Escape and the scrim dismiss it, and focus stays inside while it is open.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		open: { control: "boolean" },
		variant: {
			control: "select",
			options: ["default", "feature"],
			description: "Default matches Type=Default. Feature matches Type=Whatisnew.",
		},
		eyebrow: { control: "text" },
		title: { control: "text" },
		description: { control: "text" },
		image: { control: "text" },
		imageAlt: { control: "text" },
		video: { control: "text" },
		media: { table: { disable: true } },
		closeOnScrim: { control: "boolean" },
		closeLabel: { control: "text" },
		step: { control: { type: "number", min: 0, max: 10, step: 1 } },
		stepCount: { control: { type: "number", min: 0, max: 10, step: 1 } },
		onClose: { table: { disable: true } },
		onStepChange: { table: { disable: true } },
		children: { table: { disable: true } },
		actions: { table: { disable: true } },
		className: { table: { disable: true } },
	},
	args: {
		onClose: fn(),
		onStepChange: fn(),
		open: false,
		variant: "default",
		closeOnScrim: true,
		closeLabel: "Close",
		eyebrow: "What's new",
		title: "Title",
		description: DEFAULT_DESCRIPTION,
		image: "",
		imageAlt: "",
		video: "",
		step: 0,
		stepCount: 0,
	},
};

export default meta;

export const Default = {
	args: {
		variant: "default",
		eyebrow: "What's new",
		title: "Title",
	},
	render: (args) => (
		<ModalTrigger>
			{({ open, setOpen }) => (
				<Modal
					{...args}
					open={open}
					onClose={() => {
						args.onClose?.();
						setOpen(false);
					}}
					actions={
						<>
							<Button
								role="tertiary"
								label="Cancel"
								onClick={() => setOpen(false)}
							/>
							<Button
								role="primary"
								label="Confirm"
								onClick={() => setOpen(false)}
							/>
						</>
					}
				/>
			)}
		</ModalTrigger>
	),
};

export const Feature = {
	args: {
		variant: "feature",
		eyebrow: "What's new",
		title: "Z-index tokens",
		description: "Layers now follow a short scale, so stacked surfaces stay in order.",
	},
	render: (args) => (
		<ModalTrigger label="See what's new">
			{({ open, setOpen }) => (
				<Modal
					{...args}
					open={open}
					media={illustration(zIndexSvg)}
					onClose={() => {
						args.onClose?.();
						setOpen(false);
					}}
					actions={
						<Button
							role="primary"
							label="Continue"
							onClick={() => setOpen(false)}
						/>
					}
				/>
			)}
		</ModalTrigger>
	),
};

export const OpenByDefault = {
	name: "Open (controls)",
	args: {
		open: true,
		variant: "default",
		eyebrow: "What's new",
		title: "Inspect with Controls",
		description:
			"Toggle props in the Controls panel. Close via the button or Escape.",
	},
	render: (args) => {
		const [, updateArgs] = useArgs();

		const close = () => {
			args.onClose?.();
			updateArgs({ open: false });
		};

		return (
			<>
				{!args.open && (
					<Button
						label="Reopen modal"
						onClick={() => updateArgs({ open: true })}
					/>
				)}
				<Modal
					{...args}
					onClose={close}
					actions={
						<>
							<Button role="tertiary" label="Cancel" onClick={close} />
							<Button role="primary" label="Confirm" onClick={close} />
						</>
					}
				/>
			</>
		);
	},
};

const WHATS_NEW_STEPS = [
	{
		eyebrow: "What's new",
		title: "Z-index tokens",
		description: "Layers now follow a short scale, so stacked surfaces stay in order.",
		actionLabel: "Continue",
		media: illustration(zIndexSvg),
	},
	{
		eyebrow: "What's new",
		title: "Opacity scale",
		description: "Transparency now steps from hidden to solid on the same scale.",
		actionLabel: "Got it",
		media: illustration(opacitySvg),
	},
];

export const WhatsNew = {
	name: "What's new",
	parameters: {
		controls: { disable: true },
		docs: {
			description: {
				story:
					"Multi-step feature tour using `variant=\"feature\"` with `step` / `stepCount` / `onStepChange`. Each step uses a What's new SVG whose fills, lines and labels follow `--color-illustration-*`.",
			},
		},
	},
	render: () => {
		const [open, setOpen] = useState(false);
		const [step, setStep] = useState(0);
		const current = WHATS_NEW_STEPS[step];
		const isLast = step === WHATS_NEW_STEPS.length - 1;

		return (
			<>
				<Button
					label="What's new"
					onClick={() => {
						setStep(0);
						setOpen(true);
					}}
				/>
				<Modal
					variant="feature"
					open={open}
					onClose={() => setOpen(false)}
					media={current.media}
					eyebrow={current.eyebrow}
					title={current.title}
					description={current.description}
					step={step}
					stepCount={WHATS_NEW_STEPS.length}
					onStepChange={setStep}
					actions={
						<Button
							role="primary"
							label={current.actionLabel}
							onClick={() => {
								if (isLast) {
									setOpen(false);
									return;
								}
								setStep((value) => value + 1);
							}}
						/>
					}
				/>
			</>
		);
	},
};
