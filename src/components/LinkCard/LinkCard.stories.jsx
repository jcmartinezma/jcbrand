import { fn } from "storybook/test";
import { LinkCard } from "./index.js";
import demoImage from "./assets/link-card-demo.png";

/** @type {import('@storybook/react-vite').Meta<typeof LinkCard>} */
const meta = {
	title: "Components/LinkCard",
	component: LinkCard,
	parameters: {
		layout: "centered",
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
			<div style={{ width: "min(100vw - 2rem, 20rem)" }}>
				<Story />
			</div>
		),
	],
};

export default meta;

export const Default = {};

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
