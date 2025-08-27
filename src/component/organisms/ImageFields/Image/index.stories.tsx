import type { ComponentProps } from "react";
import type { Meta, StoryFn } from "@storybook/react-vite";
import WltCutoffSingleImageUpload from ".";

export default {
  title: "Components/Image/SingleImageUpload",
  component: WltCutoffSingleImageUpload,
    // tags: ["autodocs"],
    
  argTypes: {
    accept: { control: "text" },
    label: { control: "text" },
    initialImage: { control: "text" },
    imgPrevText: { control: "text" },
    disabled: { control: "boolean" },
    labelColor: { control: "color" },
    labelSize: { control: "text" },
    boxBorderColor: { control: "text" },
    boxBorderRadius: { control: "text" },
    width: { control: "text" },
    height: { control: "text" },
    boxBgColor: { control: "color" },
    imgPrevTextColor: { control: "color" },
  },
} as Meta;

const Template: StoryFn<ComponentProps<typeof WltCutoffSingleImageUpload>> = (args) => (
  <WltCutoffSingleImageUpload {...args} />
);

export const Image = Template.bind({});
Image.args = {
  accept: "image/*",
  label: "Image Upload",
  imgPrevText: "Upload Offer Poster (or) Relevant Image",
  labelSize: "",
  labelColor: "",
  boxBorderColor: "",
};

export const Customise = Template.bind({});
Customise.args = {
  accept: "multi/*",
  label: "Multi Upload",
  imgPrevText: "Upload Offer Poster",
  labelSize: "17px",
  labelColor: "blue",
  boxBorderColor: "1px solid #ccc",
  width: "100%",
  height: "100%",
  boxBgColor: "",
  imgPrevTextColor: "",
  boxBorderRadius:""
};
