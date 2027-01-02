import { fn } from "storybook/test";
import { LinkRow } from "./index.js";

const ICON_OPTIONS = [
	"/icons/social/icon-github.svg",
	"/icons/social/icon-figma.svg",
	"/icons/social/icon-linkedin.svg",
	"/icons/social/icon-discord.svg",
	"/icons/social/icon-artstation.svg",
	"/icons/icon-home.svg",
];

/** @type {import('@storybook/react-vite').Meta<typeof LinkRow>} */
const meta = {
	title: "Components/LinkRow",
	component: LinkRow,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Social or project row from the JCBrand Link Row set. Medium uses a `--spacing-3xl` icon and an optional tag. Small uses a `--spacing-xl` icon. Title uses `--typo-body`, description uses `--typo-body-small`, and the tag uses `--typo-caption`. The idle rule is `--color-border-tertiary`; hover and keyboard focus shift the row and use `--color-border-hover`.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		size: {
			control: "select",
			options: ["medium", "small"],
		},
		title: { control: "text" },
		description: { control: "text" },
		tag: { control: "text" },
		external: { control: "boolean" },
		icon: {
			control: "select",
			options: ICON_OPTIONS,
		},
		href: { control: "text" },
		className: { table: { disable: true } },
		target: { table: { disable: true } },
		rel: { table: { disable: true } },
		onClick: { table: { disable: true } },
	},
	args: {
		onClick: fn(),
		size: "medium",
		title: "Title",
		description: "Description",
		tag: "<Motion>",
		external: true,
		icon: "/icons/social/icon-github.svg",
		href: "https://github.com",
	},
	decorators: [
		(Story) => (
			<div style={{ width: "min(100vw - 2rem, 20rem)" }}>
				<Story />
			</div>
		),
	],
};

export default meta;

export const Medium = {};

export const Hover = {
	args: {
		className: "link-row--hover",
	},
};

export const Small = {
	args: {
		size: "small",
		tag: "",
	},
};

export const WithoutExternal = {
	args: {
		external: false,
		href: "/projects/motion",
		tag: "<Motion>",
	},
};

export const WithoutTag = {
	args: {
		tag: "",
	},
};

export const AllSizes = {
	render: (args) => (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: "var(--spacing-md)",
				width: "min(100vw - 2rem, 20rem)",
			}}
		>
			<LinkRow {...args} size="medium" tag="<Motion>" />
			<LinkRow {...args} size="small" tag="" />
		</div>
	),
};
