import { Meta, StoryObj } from "@storybook/react-vite";
import { defaultCopyInputProps} from "./index.config";
import wltCutoffCopyInput from ".";

const meta: Meta<typeof wltCutoffCopyInput> = {
  title: "Components/Forms/CopyInput",
  component: wltCutoffCopyInput,
    tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof wltCutoffCopyInput>;

export const Default: Story = {
  args: {
    ...defaultCopyInputProps,

  },
};
