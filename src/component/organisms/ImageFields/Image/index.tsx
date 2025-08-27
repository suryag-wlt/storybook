 import React, { useRef, useState } from "react";
import "./index.css";
import { ICON } from "../../../../assets";


interface SingleImageUploadProps {
  accept?: string;
  label?: string;
  initialImage?: string | null;

  labelColor?: string;
  labelSize?: string;
  
  width?: string;
  height?: string;
  boxBgColor?: string;
  boxBorderColor?: string;
  boxBorderRadius?: string;

  imgPrevText?: string;
  imgPrevTextColor?: string;
  
}

const WltCutoffSingleImageUpload: React.FC<SingleImageUploadProps> = ({
  accept = "image/*",
  label = "Image Upload",
  initialImage = null,
  labelColor = "",
  labelSize = "",
  
  width = "",
  height = "",
  boxBgColor="",
  boxBorderColor="",
  boxBorderRadius="",
  
  imgPrevText = "Upload Offer Poster (or) Relevant Image",
  imgPrevTextColor = "",

}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(initialImage);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.click();
    }
  };

  const handleRemoveImage = () => {
    setImageSrc(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="col-6 col-sm-12 col-md-12 col-lg-6 col-xl-6 my-4">
      <div className="wlt-cutoff-image-upload">
        <label
          className="form-label img-upload-lable"
          style={{
            color: labelColor || "",
            fontSize: labelSize || "",
          }}
        >
          {label}
        </label>
        <div className="image-upload-container">
          <div
            className="image-upload-box"
            style={{
              border: ` ${boxBorderColor || ""}`,
              borderRadius: ` ${boxBorderRadius || ""}`,
              width: ` ${width ||""} `,
              height: ` ${height ||""} `,
              backgroundColor: ` ${boxBgColor ||""} `,
            }}
            onClick={!imageSrc ? handleUploadClick : undefined}
          >
            <input
              type="file"
              accept={accept}
              ref={inputRef}
              onChange={handleImageChange}
              hidden
            />

            {!imageSrc ? (
              <div id="singleimguploadContent">
                <ICON.uploadImage />
              

                <p style={{ 
                  color:`${imgPrevTextColor || ""}`
                }}>{imgPrevText}</p>
              </div>
            ) : (
              <div className="image-preview">
                <div className="preview-wrapper">
                  <img id="singlepreviewImg" src={imageSrc} alt="Preview" />
                  <span className="remove-btn" onClick={handleRemoveImage}>
                   <ICON.close className="remove-btn-icon" />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WltCutoffSingleImageUpload;
