import { Meta, StoryFn } from "@storybook/react-vite";
import { ComponentProps } from "react";
import WltCutoffMultiImageUpload from ".";

export default {
  title: "Components/Image/MultiImage",
  component: WltCutoffMultiImageUpload,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    labelColor: { control: "color" },
    labelSize: { control: "text" },

    imgPrevText: { control: "text" },
    imgPrevColor: { control: "color" },
    imgPrevSize: { control: "text" },

    boxBorderColor: { control: "text" },
    boxBorderRadius: { control: "text" },
    width: { control: "text" },
    height: { control: "text" },
    boxBgColor: { control: "color" },

    UploadMoreText: { control: "text" },
    UploadMoreColor: { control: "color" },
    UploadMoreBgColor: { control: "color" },
    UploadMoreSize: { control: "text" },
    UploadMoreBorderColor: { control: "text" },
  },
} as Meta;

const Template: StoryFn<ComponentProps<typeof WltCutoffMultiImageUpload>> = (args) => (
  <WltCutoffMultiImageUpload {...args} />
);

export const MultiImage = Template.bind({});
MultiImage.args = {
  label: "Multi Image Upload",
  labelSize: "",
  labelColor: "",
  imgPrevText: "Upload Offer Poster (or) Relevant Image",
  imgPrevSize: "",
  imgPrevColor: "",
  boxBorderColor: "",
  boxBorderRadius: "",
  width: "",
  height: "",
  boxBgColor: "",
};

export const CustomiseImageUploader = Template.bind({});
CustomiseImageUploader.args = {
  label: "Customise Image Upload",
  labelSize: "15px",
  labelColor: "red",
  imgPrevText: "Upload your Multiple Images ",
  imgPrevSize: "12px",
  imgPrevColor: " blue",
  boxBorderColor: "4px  double rgb(249, 0, 220)",
  boxBorderRadius: "2px",
  width: "700px",
  height: "250px",
  boxBgColor: "#faffed",
  UploadMoreText: "Upload More",
  UploadMoreColor: "white",
  UploadMoreBgColor: "black",
  UploadMoreSize: "12px",
  UploadMoreBorderColor: "2px",
};
