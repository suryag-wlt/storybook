import type { Meta, StoryObj } from "@storybook/react-vite";
import WltInputField from ".";
import { ICON } from "../../../assets";

const meta: Meta<typeof WltInputField> = {
  title: "Components/Molecules/WltInputField ",
  component: WltInputField,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
    onClick: { action: "clicked" },
    onSuffixClick: { action: "suffix clicked" },
    onPrefixClick: { action: "prefix clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof WltInputField>;

export const DefaultInput: Story = {
  args: {
    title: "Name",
    placeholder: "Enter your name",
    value: "",
  },
};

export const WithPrefixText: Story = {
  args: {
    title: "Price",
    placeholder: "Enter amount",
    prefixText: <ICON.search />,
  },
};

export const WithPrefixIcon: Story = {
  args: {
    title: "Amount",
    placeholder: "Enter amount",
    prefixIcon: <ICON.rupees />,
  },
};

export const WithSuffixIcon: Story = {
  args: {
    title: "Search",
    placeholder: "Search here...",
    suffixIcon: <ICON.search />,
  },
};

export const WithSuffixText: Story = {
  args: {
    title: "Duration",
    placeholder: "Enter duration",
    suffixText: "min",
  },
};

export const PasswordInput: Story = {
  args: {
    title: "Password",
    placeholder: "Enter your password",
    type: "password",
  },
};
 
