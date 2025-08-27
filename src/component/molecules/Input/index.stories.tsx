import type { Meta, StoryObj } from "@storybook/react-vite";
import WltCutoffInput from ".";
// import { BASEPATH,  } from "../../../assets";
// import { ICON } from "../../../assets";

const meta: Meta<typeof WltCutoffInput> = {
  title: "Components/Forms/Input",
  component: WltCutoffInput,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    type: { control: "text" },
    required: { control: "boolean" },
    className: { control: "text" },
    disabled: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof WltCutoffInput>;
export const TextInput: Story = {
  args: {
    label: "Text Input",
    placeholder: "Placeholder",
    required: true,
    className: "text_input",
  },
};

export const Disabled_Input: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "Text",
    required: false,
    className: "disabled_input",
    disabled: true,
  },
};

export const Rupees_Input: Story = {

  args: {
    label: "Rupees Input",
    placeholder: "Placeholder",
    required: false,
    suffixText: "pencil"
  },
};

export const Discount_Input: Story = {
  args: {
    label: "Discount Input",
    placeholder: "Placeholder",
    required: false,
    className: "discount_input",
   
  },
};

export const Phone_No: Story = {
  args: {
    label: "Phone No.",
    placeholder: "Placeholder",
    prefixIcon: "+91",
    required: false,
    className: "phone_no",
  },
};

export const Location: Story = {
  args: {
    label: "Location",
    placeholder: "Placeholder",
    required: false,
    className: "location",
  },
};
export const Applicable_Discount_Input: Story = {
  args: {
    label: "Applicable Discount Input",
    placeholder: "Placeholder",
    required: false,
    className: "applicable_discount_input",

  },
};

export const Search: Story = {
  args: {
    label: "Search",
    placeholder: "Placeholder",
    className: "search",
  },
};
