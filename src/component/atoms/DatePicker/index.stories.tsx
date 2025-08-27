/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import MyDatePicker from ".";
import { Dayjs } from "dayjs";
import WltDatePicker from ".";

const meta: Meta<typeof WltDatePicker> = {
  title: "Components/Forms/DatePicker",
  component: WltDatePicker,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    size: { control: "radio", options: ["small", "medium"] },
    width: { control: "text" },
    fontSize: { control: "text" },
    fontWeight: { control: "text" },
    disabled: { control: "boolean" },

  },
  args: {
    label: "Pick a date",
    placeholder: "Select date",
    size: "medium",
    width: "250px",
    fontSize: "14px",
    fontWeight: "400",
    disabled: false,

  },
};

export default meta;

type Story = StoryObj<typeof WltDatePicker>;

export const DatePicker: Story = {
  render: (args) => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    return (
      <MyDatePicker
        {...args}
        value={selectedDate}
        onChange={(date) => {
          setSelectedDate(date);
          console.log("Selected date:", date?.format("DD-MM-YYYY"));
        }}
      />
    );
  },
};

export const DatePickerLarge: Story = {
  render: (args) => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    return (
      <MyDatePicker
        {...args}
        width="340px"
        value={selectedDate}
        onChange={(date) => {
          setSelectedDate(date);
          console.log("Selected date:", date?.format("DD-MM-YYYY"));
        }}
      />
    );
  },
};

export const DatePickerXLarge: Story = {
  render: (args) => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    return (
      <MyDatePicker
        {...args}
        width="500px"
        value={selectedDate}
        onChange={(date) => {
          setSelectedDate(date);
          console.log("Selected date:", date?.format("DD-MM-YYYY"));
        }}
      />
    );
  },
};
