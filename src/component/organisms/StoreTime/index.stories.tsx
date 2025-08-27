import { ComponentProps } from "react";


import { Meta, StoryFn } from "@storybook/react-vite";
import StoreTime from ".";
import WltCutoffStoreTime from ".";

export default {
  title: "Components/Forms/StoreTime",
  component: WltCutoffStoreTime,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    labelColor: { control: "color" },
    labelFontSize: { control: "text" },
    labelFontWeight: {
      control: "select",
      options: ["normal", "bold", "lighter", "500", "600", "700"],
    },
    days: {
      control: "check",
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
    toggleColWidth: {
      control: "select",
      options: ["", "100px", "150px", "200px"],
    },
    openText: { control: "text" },
    openTextColor: { control: "color" },
    closeText: { control: "text" },
    closeTextColor: { control: "color" },

    timePickerWidth: {
      control: "select",
      options: ["", "500px", "600px", "800px"],
    },
  },
} as Meta;

const Template: StoryFn<ComponentProps<typeof WltCutoffStoreTime>> = (args) => (
  <StoreTime {...args} />
);

export const StoreTimeComponent = Template.bind({});
StoreTimeComponent.args = {
  label: "Store Time",
};

export const CustomStoreTime = Template.bind({});
CustomStoreTime.args = {
  label: "Business Hours",
  labelColor: "#000",
  labelFontSize: "16px",
  labelFontWeight: "bold",
  days: [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ],
  dayLabels: {
    monday: "Mon",
    tuesday: "Tues",
    wednesday: "Wed",
    thursday: "Thur",
    friday: "Fri",
    saturday: "sat",
    sunday: "sun ",
  },
  dayLabelColor: "Gray",
  dayLabelFontSize: "16px",
  dayLabelFontWeight: "500",
  dayColWidth: "70px",

  toggleColWidth:"120px",
  openText: "On",
  openTextColor: "green",

  closeText: "Off",
  closeTextColor: "red",

  timePickerWidth:"400px"

};
