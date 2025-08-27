/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import WltCutoffDropDownButton from '.';

type OptionType = {
  label: string;
  value: string;
};

const meta: Meta<typeof WltCutoffDropDownButton> = {
  title: 'Components/Forms/DropDownButton',
  component: WltCutoffDropDownButton,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    isDisabled: {
      control: 'boolean',
    },
    suffixLabel: {
      control: 'text',        
    },
    suffixLink: {
      control: 'text',        
    },
    customSuffix: {
      control: false,           
    },
  },
};

export default meta;
type Story = StoryObj<typeof WltCutoffDropDownButton>;

const DropDownStoryComponent = (args: any) => {
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);

  return (
    <WltCutoffDropDownButton
      {...args}
      value={selectedOption}
      onChange={setSelectedOption}
    />
  );
};



export const DropDown: Story = {
  render: DropDownStoryComponent,
  args: {
    label: 'Select Item',
    placeholder: 'Choose an option',
    size: 'md',
    isDisabled: false,
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ],
             
  },
};
export const OffeType: Story = {
  render: DropDownStoryComponent,
  args: {
    label: 'Select Item',
    placeholder: 'Choose an option',
    size: 'md',
    isDisabled: false,
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ],
    suffixLink: 'https://www.widelast.com/index.html', 
    suffixLabel: 'Sample',   
  },
};
