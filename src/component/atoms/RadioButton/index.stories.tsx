import  { useState } from 'react';
import { Meta, StoryObj, StoryFn } from '@storybook/react-vite';
import WltCutoffRadioButton from '.';



const meta: Meta<typeof WltCutoffRadioButton> = {
  title: 'Components/Forms/RadioButton',
  component: WltCutoffRadioButton,
  tags: ['autodocs'],
  argTypes: {
    selectedValue: { control: 'text' },
    name: { control: 'text' },
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof WltCutoffRadioButton>;

const Template: StoryFn<typeof WltCutoffRadioButton> = (args) => {
  const [selected, setSelected] = useState(args.selectedValue);

  return (
    <WltCutoffRadioButton
      {...args}
      selectedValue={selected}
      onChange={(val) => {
        setSelected(val);
        args.onChange?.(val);
      }}
    />
  );
};

export const Default: Story = {
  render: Template,
  args: {
    name: 'sample-radio',
    selectedValue: 'male',
    options: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' },
      { label: 'Genderless', value: 'genderless' },
    ],
  },
};
