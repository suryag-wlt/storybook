import { Meta, StoryObj } from "@storybook/react-vite";
import WltCutOffTagInput from ".";

const meta: Meta<typeof WltCutOffTagInput> = {
  title: "Components/Forms/TagInput",
  component: WltCutOffTagInput,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    labelColor: { control: "color" },
    labelSize: { control: "text" },

    inputSize: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    inputFontSize: { control: "text" },
    inputFontWeight: { control: "text" },

    tagBgColor: { control: "color" },
    tagTextColor: { control: "color" },
    tagBorderColor: { control: "color" },
    tagPadding: { control: "text" },
    tagMargin: { control: "text" },
    tagBorderRadius: { control: "text" },
    className: { control: false },
    onChange: { action: "tags changed" },
  },
};

export default meta;

type Story = StoryObj<typeof WltCutOffTagInput>;

export const Default: Story = {
  args: {
    label: "Tags",
    placeholder: "Enter Tags",
    tagBorderColor: "none",
    initialTags: [],
  },
};

export const Customized: Story = {
  args: {
    label: "Skills",
    placeholder: "Add a skill",
    labelColor: "#4A90E2",
    labelSize: "18px",
    inputSize: "large",
    inputFontSize: "14px",
    inputFontWeight: "400",
    tagBgColor: "#f7f7f7",
    tagTextColor: "#222",
    tagBorderColor: "#999",
    tagPadding: "6px 10px",
    tagMargin: "4px",
    tagBorderRadius: "16px",
    initialTags: ["javascript","css"],
  },
};

export const SmallInput: Story = {
  args: {
    label: "Keywords",
    placeholder: "Type and press Enter",
    inputSize: "small",
    inputFontSize: "",
    tagBgColor: "#e8f0fe",
    tagTextColor: "#0b5394",
    tagPadding: "4px 8px",
    tagBorderRadius: "10px",
    initialTags: ["html", "ui"],
  },
};
