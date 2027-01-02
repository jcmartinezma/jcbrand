import { fn } from "storybook/test";
import { LinkCard } from "./index.js";
import demoImage from "./assets/link-card-demo.png";

/** @type {import('@storybook/react-vite').Meta<typeof LinkCard>} */
const meta = {
	title: "Components/LinkCard",
	component: LinkCard,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Project link from the JCBrand Link Card set. Title uses `--typo-body` and `--color-text-primary`. Description uses `--typo-body-small` and `--color-text-secondary`. The idle border is `--color-border-tertiary`; hover and keyboard focus use `--color-border-hover`.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		title: { control: "text" },
		description: { control: "text" },
		image: { control: "text" },
		imageAlt: { control: "text" },
		imageOnly: { control: "boolean" },
		external: { control: "boolean" },
		href: { control: "text" },
		className: { table: { disable: true } },
		target: { table: { disable: true } },
		rel: { table: { disable: true } },
		onClick: { table: { disable: true } },
	},
	args: {
		onClick: fn(),
		title: "Title",
		description: "Description",
		image: demoImage,
		imageAlt: "",
		imageOnly: false,
		external: true,
		href: "https://jcmartinez.net",
	},
	decorators: [
		(Story) => (
			<div
				style={{
					width:
						"min(100vw - 2rem, calc(var(--spacing-11xl) * 2 + var(--spacing-2xs)))",
				}}
			>
				<Story />
			</div>
		),
	],
};

export default meta;

export const Default = {};

export const Hover = {
	args: {
		className: "link-card--hover",
	},
};

export const ImageOnly = {
	args: {
		imageOnly: true,
		title: "Project thumbnail",
		description: "",
		external: false,
	},
	decorators: [(Story) => <Story />],
};

export const WithoutExternal = {
	args: {
		external: false,
		href: "/projects/demo",
	},
};
