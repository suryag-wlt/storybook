import { ComponentProps } from "react";
import { Meta, StoryFn } from "@storybook/react-vite";
import WltCutoffSelectedImageUploader from ".";



export default {
    title:"Components/Image/SelectedImageUpload",
    component:WltCutoffSelectedImageUploader,
    tags:["autodocs"],
    argTypes: { 
        label:{control :"text"},
        labelColor:{control :"color"},
        labelSize:{control :"text"},
        imgPrevText:{control :"text"},
        imgPrevColor:{control :"color"},
        imgPrevSize:{control :"text"},
        boxBorderColor:{control :"color"},
        boxBorderRadius:{control :"text"},
        width:{control :"text"},
        height:{control :"text"},
        boxBgColor:{control :"color"},
        UploadMoreText:{control :"text"},
        UploadMoreColor:{control :"color"},
        UploadMoreSize:{control :"text"},
        UploadMoreBgColor:{control :"color"},
        UploadMoreBorderColor:{control :"color"},
        
    },
} as Meta;

const Template :StoryFn<ComponentProps<typeof WltCutoffSelectedImageUploader>> =(args)=>(
    <WltCutoffSelectedImageUploader {...args}/>
);


export const SelectedImage = Template.bind({});
SelectedImage.args ={
    label:"Upload  Image ",
    labelColor:"",
    labelSize:"",
    imgPrevText:"upload image or Select Image",
    imgPrevColor:"",
    imgPrevSize:"",
    boxBorderColor:"",
    boxBorderRadius:"",
    width:"",
    height:"",
    boxBgColor:"",
    UploadMoreText:"upload More Image",
    UploadMoreColor:"",
    UploadMoreSize:"12px",
    UploadMoreBgColor:"",
    UploadMoreBorderColor:"",

} ;

export const CustomiseImgeUploader = Template.bind({});
CustomiseImgeUploader.args ={
    label:"upload image or Select Image", 
    labelColor:"pink",
    labelSize:"15px",
    imgPrevText:"upload image or Select Image",
    imgPrevColor:"",
    imgPrevSize:"",
    boxBorderColor:"",
    boxBorderRadius:"",
    width:"",
    height:"",
    boxBgColor:"",
    UploadMoreText:"",
    UploadMoreColor:"",
    UploadMoreSize:"",
    UploadMoreBgColor:"",
    UploadMoreBorderColor:"",

} ;