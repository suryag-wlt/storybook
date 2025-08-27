import  { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import WltCutoffPassword, { PasswordInputProps } from "."; 


const meta: Meta<typeof WltCutoffPassword> = {
  title: "Components/Forms/PasswordInput",
  component: WltCutoffPassword,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    id: { control: "text" },
  },
};

export default meta;

type Story = StoryObj<typeof WltCutoffPassword>;

const PasswordInputWrapper = (args: PasswordInputProps) => {
  const [value, setValue] = useState("");

  return (
    <WltCutoffPassword
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export const Password: Story = {
  render: (args) => <PasswordInputWrapper {...args} />,
  args: {
    label: "Password",
    placeholder: "Enter password",
    id: "password-input",
    value: "password",
  },
};
