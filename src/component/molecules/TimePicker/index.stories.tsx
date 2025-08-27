import { Meta, StoryFn } from "@storybook/react-vite";
import TimePicker from ".";
import WltTimePicker from ".";

export default {
  title: "Components/Forms/TimePicker",
  component: WltTimePicker,
   tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    color: { control: "color" },
    disabled: { control: "boolean" },

    width: { control: "text" },
    fontSize: { control: "text" },
    fontWeight: { control: "text" },
    onChange: { action: "timeChanged" },
  },
} as Meta<typeof TimePicker>;

type TimePickerProps = React.ComponentProps<typeof WltTimePicker>;

const Template: StoryFn<TimePickerProps> = (args) => <TimePicker {...args} />;

export const TimePicker1 = Template.bind({});
TimePicker1.args = {
  label: "Time Picker",
  placeholder: "Choose time",
  color: "#000000",
  disabled: false,

  width: "340px",
  fontSize: "14px",
  fontWeight: "400",
  border:""
};

export const TimePicker2 = Template.bind({});
TimePicker2.args = {
  label: "Cutoff Time",
  placeholder: "Choose time",
  color: "red",
  disabled: true,
  width: "440px",
  fontSize: "14px",
  fontWeight: "400",
  border:"1px solid red"
};
