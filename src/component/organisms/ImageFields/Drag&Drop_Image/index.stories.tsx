import { Meta, StoryFn } from "@storybook/react-vite";
import { ComponentProps } from "react";
import WltCutoffDrapandDropImgUpload from ".";

export default {
  title: "Components/Image/DragandDropImageUpload",
  component: WltCutoffDrapandDropImgUpload,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    labelColor: { control: "color" },
    labelSize: { control: "text" },

    imgPrevText: { control: "text" },
    imgPrevColor: { control: "color" },
    imgPrevSize: { control: "text" },

    imgPrevSpanText: { control: "text" },
    imgPrevSpanColor: { control: "color" },

    aferImgPrevText: { control: "text" },
    afterImgPrevSpanText: { control: "text" },

    boxWidth: { control: "text" },
    boxHeight: { control: "text" },
    boxBgColor: { control: "color" },
    boxBorder: { control: "text" },
    boxBorderRadius: { control: "text" },

    imgGridHeight: { control: "text" },
    imgGridWidth: { control: "text" },
    imgGridGap: { control: "text" },
    imgGridBoxRadius: { control: "text" },
  },
} as Meta;

const Template: StoryFn<ComponentProps<typeof WltCutoffDrapandDropImgUpload>> = (
  args
) => <WltCutoffDrapandDropImgUpload {...args} />;

export const DragAndDropImage = Template.bind({});
DragAndDropImage.args = {
  label: "Gallery",
  labelColor: "",
  labelSize: "14px",
  imgPrevText: "Drop images to upload or ",
  imgPrevColor: "",
  imgPrevSize: "",
  imgPrevSpanText: "Browser",
  imgPrevSpanColor: "",
  aferImgPrevText: " Drop files to upload or ",
  afterImgPrevSpanText: "Browser",
  boxBorder: "",
  boxBorderRadius: "",
  boxWidth: "",
  boxHeight: "",
  boxBgColor: "",

  imgGridHeight: "",
  imgGridWidth: "",
  imgGridGap: "",
  imgGridBoxRadius: "",
};


export const CustomiseDragAndDrop = Template.bind({});
CustomiseDragAndDrop.args = {
  label: "Drag and Drop Image",
  labelColor: "#8c34e3",
  labelSize: "13px",
  imgPrevText: "upload image or ",
  imgPrevColor: "red",
  imgPrevSize: "12px",
  imgPrevSpanText: "Drag and Drop Here ",
  imgPrevSpanColor: "blue",
  aferImgPrevText: "Upload More Images or ",
  afterImgPrevSpanText: " Drag and Drop Here",
  boxBorder: "1px solid #f58e87",
  boxBorderRadius: "10px",
  boxWidth: "500px",
  boxHeight: "",
  boxBgColor: "#f4eeee",
  imgGridHeight: "",
  imgGridWidth: "",
  imgGridGap: "",
  imgGridBoxRadius: "",
  
};


