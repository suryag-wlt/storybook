
import { ComponentProps } from "react";
import { Meta, StoryFn } from "@storybook/react-vite";
import "./index.css";
import WltCutoffBuySection from ".";
export default {
  title: "Components/Forms/BuySection",
  component: WltCutoffBuySection,
    tags: ['autodocs'],
  argTypes: {
    mode: {
      control: { type: "select" },
      options: ["BuyItem", "Item"],
    },
    label: { control: "text" },
    labelSize: { control: "text" },
    labelColor: { control: "color" },

    placeholder: { control: "text" },
    width: { control: "text" },
    border: { control: "text" },
    borderRadius: { control: "text" },
    backgroundColor: { control: "color" },
    color: { control: "color" },

    rupeesLabel: { control: "text" },
    rupeesFontSize: { control: "text" },
    rupeesFontColor: { control: "color" },
    rupeesPlaceholder: { control: "text" },

    percentageLabel: { control: "text" },
    percentageFontSize: { control: "text" },
    percentageFontColor: { control: "color" },
    percentagePlaceholder: { control: "text" },


    addRowLable: { control: "text" },
    addRowFontSize: { control: "text" },
    addRowFontColor: { control: "color" },
    addRowBorder: { control: "text" },
    addRowPadding: { control: "text" },
    addRowBorderRadius: { control: "text" },
    addRowBgColor: { control: "color" },
   
   
    itemInputPlaceholder: { control: "text" },
    itemInputWidth: { control: "text" },    
    itemInputTextColor: { control: "color" },
    itemInputTextSize: { control: "text" },


    

    itemRowDeletableBgColor:{control:"color"},
    itemRowNonDeletableBgColor:{control:"color"}



  },
}as Meta;

const Template: StoryFn<ComponentProps<typeof WltCutoffBuySection>> = (args) => (
  <WltCutoffBuySection {...args} />
);

export const BuyItem = Template.bind({});
BuyItem.args = {
  mode: "BuyItem",
  label:"Buys",
  labelSize:"14px",
  labelColor:"",
  placeholder:"Select",
  width:"",
  border:"",
  borderRadius:"4px",
  backgroundColor:"",
  color:"",

  rupeesLabel:"Amount",
  rupeesFontSize:"14px",
  rupeesFontColor:"",
  rupeesPlaceholder:"Enter Amount",
  percentageLabel:"Percentage",
  percentageFontSize:"",
  percentageFontColor:"",
  percentagePlaceholder:"Enter Amount",



};

export const Item = Template.bind({});
Item.args = {
  mode: "Item",
  label:"Buys",
  labelSize:"12px",
  labelColor:"",
  placeholder:"",
  width:"",
  border:"1px solid red",
  borderRadius:"",
  backgroundColor:"",
  color:"",
  



};
