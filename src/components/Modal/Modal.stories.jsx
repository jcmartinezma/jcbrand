import { useState } from "react";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Modal } from "./index.js";
import zIndexSvg from "./assets/Z-index.svg?raw";

/** Placeholder for Storybook. Replace with your asset per step. */
const PLACEHOLDER_IMAGE =
	"data:image/svg+xml," +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="620" height="292" viewBox="0 0 620 292" fill="none">
			<rect width="620" height="292" fill="#242424"/>
			<rect x="213" y="133" width="99" height="91" stroke="#EFEFEF" stroke-width="1" fill="#2B2B2B"/>
			<rect x="262" y="92" width="99" height="91" stroke="#EFEFEF" stroke-width="1" fill="#2B2B2B"/>
			<rect x="312" y="46" width="99" height="91" stroke="#EFEFEF" stroke-width="1" fill="#2B2B2B"/>
		</svg>`,
	);

/**
 * @param {{ label?: string, children: (api: { open: boolean, setOpen: (open: boolean) => void }) => import("react").ReactNode }} props
 */
function ModalTrigger({ label = "Open modal", children }) {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button role="primary" label={label} onClick={() => setOpen(true)} />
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
	},
	tags: ["autodocs"],
	argTypes: {
		open: { control: "boolean" },
		variant: {
			control: "select",
			options: ["default", "feature"],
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
		description:
			"In a world where creativity knows no bounds, the possibilities are endless. Imagine a place where ideas flow like a river, and innovation is the heartbeat of progress.",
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
								role="secondary"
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
		description: "This is sample body copy for the feature modal.",
		image: PLACEHOLDER_IMAGE,
		imageAlt: "",
	},
	render: (args) => (
		<ModalTrigger label="See what's new">
			{({ open, setOpen }) => (
				<Modal
					{...args}
					open={open}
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
						role="primary"
						label="Reopen modal"
						onClick={() => updateArgs({ open: true })}
					/>
				)}
				<Modal
					{...args}
					onClose={close}
					actions={
						<>
							<Button role="secondary" label="Cancel" onClick={close} />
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
		description: "This is sample body copy for the feature modal.",
		actionLabel: "Continue",
		image: "",
		video: "",
		media: (
			<div
				className="modal__image"
				aria-hidden="true"
				dangerouslySetInnerHTML={{ __html: zIndexSvg }}
			/>
		),
	},
	{
		eyebrow: "What's new",
		title: "Clearer shortcuts",
		description:
			"Frequent commands now live in one place, with short labels that are easy to scan.",
		actionLabel: "Continue",
		image: PLACEHOLDER_IMAGE,
		video: "",
	},
	{
		eyebrow: "What's new",
		title: "Ready to go",
		description:
			"Close this tour whenever you like. You can always open it again from the menu.",
		actionLabel: "Got it",
		image: PLACEHOLDER_IMAGE,
		video: "",
	},
];

export const WhatsNew = {
	name: "What's new",
	parameters: {
		controls: { disable: true },
		docs: {
			description: {
				story:
					"Multi-step feature tour using `variant=\"feature\"` with `step` / `stepCount` / `onStepChange`.",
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
					role="primary"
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
					image={current.image}
					imageAlt=""
					video={current.video}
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
