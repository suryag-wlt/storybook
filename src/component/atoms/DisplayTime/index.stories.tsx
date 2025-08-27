
import { Meta, StoryFn } from "@storybook/react-vite";
import WltcutoffDisplayTime from ".";
import { ComponentProps } from "react";

export default {
  title: "Components/Forms/DisplayTime",
  component: WltcutoffDisplayTime,
  argTypes: {
    label: { control: "text" },
    labelColor: { control: "color" },
    labelFontSize: {
      control: "select",
      options: ["10px", "12px", "14px", "16px"],
    },
    labelFontWeight: {
      control: "select",
      options: ["normal", "bold", "lighter", "500", "600", "700"],
    },
    days: {
      control: {
        type: "check",
      },
      options: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
    },
    dayLabels: [
      { label: "monday", value: "monday" },
      { label: "Tuesday", value: "tuesday" },
      { label: "Wednesday", value: "wednesday" },
      { label: "Thursday", value: "thursday" },
      { label: "Friday", value: "friday" },
      { label: "Saturday", value: "saturday" },
      { label: "Sunday", value: "sunday" },
    ],
    dayLabelColor: { control: "color" },
    dayLabelFontSize: {
      control: "select",
      options: ["10px", "12px", "14px", "16px"],
    },
    dayLabelFontWeight: {
      control: "select",
      options: ["normal", "bold", "lighter", "500", "600", "700"],
    },
    dayColWidth: {
      control: "select",
      options: ["", "50px", "80px", "100px"],
    },

    timePickerWidth: {
      control: "select",
      options: ["", "500px", "600px", "800px"],
    },
  },
} as Meta;

const Template: StoryFn<ComponentProps<typeof WltcutoffDisplayTime>> = (args) => (
  <WltcutoffDisplayTime {...args} />
);

export const DisplayTime1 = Template.bind({});
DisplayTime1.args = {
  label: "Display Time",
};
export const CustomDisplayTime = Template.bind({});
CustomDisplayTime.args = {
  label: "Show Time ",
  labelColor: "#000",
  labelFontSize: "16px",
  labelFontWeight: "bold",
  days: ["monday", "tuesday"],
  dayLabels: {
    monday: "Mon",
    tuesday: "Tues",
    wednesday: "Wed",
    thursday: "Thur",
    friday: "Fri",
    saturday: "sat",
    sunday: "sun ",
  },
  dayLabelColor: "red",
  dayLabelFontSize: "16px",
  dayLabelFontWeight: "400",
  dayColWidth: "50px",
  timeInputColor:"black",
  timePickerWidth: "400px",
};
