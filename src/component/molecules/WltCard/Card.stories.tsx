import type { Meta, StoryObj } from "@storybook/react-vite";
import WltCard from ".";
import { ICON } from "../../../assets";

const meta: Meta<typeof WltCard> = {
  title: "Components/Molecules/WltCard ",
  component: WltCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    fontSize: { control: "text" },
    color: { control: "text" },
    description: { control: "text" },
    descriptioncolor: { control: "text" },
    descriptionfontSize: { control: "text" },
    value: { control: "text" },
    valuefontSize: { control: "text" },
    valuecolor: { control: "text" },
    iconBg: { control: "text" },
    bgColor: { control: "text" },
    icon: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof WltCard>;

export const ProfileVisitors: Story = {
  args:{
    title:"Profile Visitors",
    description:"( Last 30 Days)",
    value:"27k",
    
    icon:<ICON.barchart />,
    iconBg:"#ECF5EA",
    bgColor:"#fbfbfbff"
  }
};
export const SalesExecution: Story = {
  args:{
    title:"Sales Execution",
    description:"( Last 7 Days)",
    value:"54",

    icon:<ICON.shoppingBag />,
    iconBg:"#FFF3DD",
    bgColor:"#fbfbfbff"
  }
};
export const NewSubscribers: Story = {
  args:{
    title:"New Subscribers ",
    description:"( Today)",
    value:"100",

    icon:<ICON.newSubscriptions />,
    iconBg:"#EBF3FF",
    bgColor:"#fbfbfbff"
  }
};
