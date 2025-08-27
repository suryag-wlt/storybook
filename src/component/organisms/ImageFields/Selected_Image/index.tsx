import React, { useRef, useState } from "react";
import "./index.css";
import { ICON } from "../../../../assets";

interface ImageItemProps {
  id: string;
  src?: string;
  selected?: boolean;

  label?: string;
  labelColor?: string;
  labelSize?: string;

  imgPrevText?: string;
  imgPrevColor?: string;
  imgPrevSize?: string;

  boxBorderColor?: string;
  boxBorderRadius?: string;
  width?: string;
  height?: string;
  boxBgColor?: string;

  UploadMoreText?: string;
  UploadMoreColor?: string;
  UploadMoreSize?: string;
  UploadMoreBgColor?: string;
  UploadMoreBorderColor?: string;
}

const WltCutoffSelectedImageUploader: React.FC<ImageItemProps> = ({
  label = "Select Image ",
  labelColor = "",
  labelSize = "",
  imgPrevText = "upload image or Select Image",
  imgPrevColor = "",
  imgPrevSize = "",
  boxBorderColor = "",
  boxBorderRadius = "",
  width = "",
  height = "",
  boxBgColor = "",
  UploadMoreText = "Upload More",
  UploadMoreColor = "",
  UploadMoreSize = "",
  UploadMoreBgColor = "",
  UploadMoreBorderColor = "",
  
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<ImageItemProps[]>([]);

  const generateId = () =>
    Math.random().toString(36).substring(2) + Date.now().toString(36);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);

    fileArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          const newImage: ImageItemProps = {
            id: generateId(),
            src: e.target.result as string,
            selected: false,
            labelColor: "",
            labelSize: "",
          };
          setImages((prev) => [...prev, newImage]);
        }
      };
      reader.readAsDataURL(file);
    });

    event.target.value = "";
  };

  const toggleImageSelect = (id: string) => {
    setImages((prevImages) =>
      prevImages.map((image) =>
        image.id === id ? { ...image, selected: !image.selected } : image
      )
    );
  };

  const handleDeleteSelected = () => {
    setImages((prevImages) => prevImages.filter((image) => !image.selected));
  };

  const hasSelectedImages = images.some((image) => image.selected);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const getGridClass = () => {
    if (images.length === 1) return "full-width";
    if (images.length === 2) return "grid-2";
    if (images.length >= 3 && images.length <= 4) return "grid-3-4";
    return "normal-grid";
  };

  return (
    <div className="col-6 col-sm-12 col-md-12 col-lg-6 col-xl-6 my-4">
      <div className="wlt-cutoff-selected-image-deleted mb-5">
        <label
          className="upload-title"
          style={{
            color: `${labelColor || ""}`,
            fontSize: `${labelSize || ""}`,
          }}
        >
          {label}
        </label>

        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          multiple
          hidden
          onChange={handleFileChange}
        />

        {!images.length ? (
          <div
            className="upload-box"
            onClick={triggerFileSelect}
            style={{
              backgroundColor: `${boxBgColor || ""}`,
              width: `${width || ""}`,
              height: `${height || ""}`,
              borderRadius: `${boxBorderRadius || ""}`,
              borderColor: `${boxBorderColor || ""}`,
              cursor: "pointer",
            }}
          >
         <ICON.uploadImage />

  
            <p
              style={{
                color: imgPrevColor,
                fontSize: imgPrevSize,
              }}
            >
              {imgPrevText}
            </p>
          </div>
        ) : (
          <div
            className="image-grid-section"
            style={{
              backgroundColor: `${boxBgColor || ""}`,
              width: `${width || ""}`,
              height: `${height || ""}`,
              borderRadius: `${boxBorderRadius || ""}`,
              borderColor: `${boxBorderColor || ""}`,
              cursor: "pointer",
            }}
          >
            <div className={`image-grid ${getGridClass()}`}
             style={{
              width: `${width || ""}`,
              height: `${height +"!important" || ""}`,
             
            }}>
              {images.map((image) => (
                <div
                  key={image.id}
                  className="image-item"
                  style={{ position: "relative", cursor: "pointer" }}
                  onClick={() => toggleImageSelect(image.id)}
                >
                  <img
                    src={image.src}
                    alt="Uploaded Preview"
                    style={{
                      opacity: image.selected ? 0.6 : 1,
                      width: "100%",
                      height: "auto",
                      pointerEvents: "none",
                    }}
                  />
                  <input
                    type="checkbox"
                    checked={image.selected}
                    readOnly
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      transform: "scale(1.2)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="upload-footer">
              <div className="col-11 text-center">
                <div className="discount-input-line-control-1">
                  <span
                    className="upload-again text-center"
                    onClick={triggerFileSelect}
                    style={{
                      cursor: "pointer",
                      color: UploadMoreColor || "",
                      fontSize: UploadMoreSize || "1px",
                      backgroundColor: UploadMoreBgColor || "",
                      borderColor: UploadMoreBorderColor || "",
                    }}
                  >
                    {UploadMoreText}
                  </span>
                </div>
              </div>

              <div className="discount-input-line-control-2">
                <div className="col-1 text-center">
                  <button
                    className={`delete-btn ${
                      hasSelectedImages ? "active" : ""
                    }`}
                    onClick={handleDeleteSelected}
                    disabled={!hasSelectedImages}
                    title="Delete Selected"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.2754 2.09961V3.21094H20.9004V5.2334H19.7754V19.7773C19.7754 20.2884 19.6148 20.7338 19.292 21.1162L19.1436 21.2764C18.7217 21.6929 18.2173 21.9004 17.625 21.9004H6.375C5.85677 21.9004 5.4058 21.7415 5.01855 21.4229L4.85645 21.2764C4.43456 20.8597 4.22461 20.3613 4.22461 19.7773V5.2334H3.09961V3.21094H8.72461V2.09961H15.2754ZM6.27539 19.8779H17.7246V5.2334H6.27539V19.8779ZM15.2754 7.65527V17.4551H13.2246V7.65527H15.2754ZM10.7754 7.65527V17.4551H8.72461V7.65527H10.7754Z"
                        fill={hasSelectedImages ? "#EBA928" : "#D9D9D9"}
                        stroke="white"
                        strokeWidth="0.2"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WltCutoffSelectedImageUploader;
