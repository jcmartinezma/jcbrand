import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Input } from "./index.js";
import "./Input.stories.css";

const STATES = ["default", "hover", "focus", "error", "disabled"];

/** @type {import('@storybook/react-vite').Meta<typeof Input>} */
const meta = {
	title: "Components/Input",
	component: Input,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Text and search field from the JCBrand Input set. States are default, hover, focus, error and disabled. The leading search icon and the keyboard shortcut are optional and on by default.",
			},
		},
	},
	tags: ["autodocs"],
	argTypes: {
		placeholder: {
			control: "text",
			description: "Empty-field text. The Figma default is Search...",
		},
		value: {
			control: "text",
			description: "Filled text. Leave empty to show the placeholder.",
		},
		showLeadingIcon: {
			control: "boolean",
			description: "Shows the search icon before the text.",
		},
		showShortcut: {
			control: "boolean",
			description: "Shows the keyboard shortcut after the text.",
		},
		shortcut: {
			control: "text",
			description: "Shortcut label. The Figma default is ⌘K.",
		},
		error: { control: "boolean" },
		disabled: { control: "boolean" },
		leadingIcon: { table: { disable: true } },
		className: { table: { disable: true } },
		onChange: { table: { disable: true } },
		defaultValue: { table: { disable: true } },
		type: { table: { disable: true } },
		name: { table: { disable: true } },
		id: { table: { disable: true } },
		"aria-label": { table: { disable: true } },
	},
	args: {
		onChange: fn(),
		placeholder: "Search...",
		value: "",
		showLeadingIcon: true,
		showShortcut: true,
		shortcut: "⌘K",
		error: false,
		disabled: false,
		"aria-label": "Search",
	},
};

export default meta;

/**
 * @param {import("react").ComponentProps<typeof Input>} args
 */
function ControlledInput(args) {
	const [value, setValue] = useState(args.value ?? "");

	useEffect(() => {
		setValue(args.value ?? "");
	}, [args.value]);

	return (
		<div className="input-story">
			<Input
				{...args}
				value={value}
				onChange={(event) => {
					setValue(event.target.value);
					args.onChange?.(event);
				}}
			/>
		</div>
	);
}

export const Default = {
	render: (args) => <ControlledInput {...args} />,
};

export const Filled = {
	args: {
		value: "Design tokens",
	},
	render: (args) => <ControlledInput {...args} />,
};

export const Hover = {
	render: (args) => (
		<div className="input-story">
			<Input {...args} className="input--hover" readOnly onChange={args.onChange} />
		</div>
	),
};

export const Focus = {
	parameters: {
		docs: {
			description: {
				story: "Focus draws the brand border on the field.",
			},
		},
	},
	play: async ({ canvasElement }) => {
		const input = canvasElement.querySelector("input");
		input?.focus({ focusVisible: true });
	},
	render: (args) => <ControlledInput {...args} />,
};

export const Error = {
	args: {
		error: true,
	},
	render: (args) => <ControlledInput {...args} />,
};

export const Disabled = {
	args: {
		disabled: true,
	},
	render: (args) => (
		<div className="input-story">
			<Input {...args} readOnly onChange={args.onChange} />
		</div>
	),
};

export const DisabledFilled = {
	args: {
		value: "Design tokens",
		disabled: true,
	},
	render: (args) => (
		<div className="input-story">
			<Input {...args} readOnly onChange={args.onChange} />
		</div>
	),
};

export const WithoutIcon = {
	args: {
		showLeadingIcon: false,
	},
	render: (args) => <ControlledInput {...args} />,
};

export const WithoutShortcut = {
	args: {
		showShortcut: false,
	},
	render: (args) => <ControlledInput {...args} />,
};

export const AllStates = {
	parameters: {
		layout: "padded",
	},
	decorators: [
		(Story) => (
			<div className="input-story input-story--states">
				<Story />
			</div>
		),
	],
	render: (args) => (
		<div className="input-story__grid">
			{[false, true].map((filled) => (
				<div className="input-story__row" key={filled ? "filled" : "empty"}>
					{STATES.map((state) => (
						<Input
							{...args}
							key={`${filled}-${state}`}
							value={filled ? "Design tokens" : ""}
							readOnly
							onChange={args.onChange}
							error={state === "error"}
							disabled={state === "disabled"}
							className={
								state === "hover"
									? "input--hover"
									: state === "focus"
										? "input--focus"
										: undefined
							}
						/>
					))}
				</div>
			))}
		</div>
	),
};
