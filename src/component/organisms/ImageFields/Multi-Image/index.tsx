import React, { useRef, useState } from "react";
import "./index.css";
import { ICON } from "../../../../assets";

interface MultiImageProps {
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

const WltCutoffMultiImageUpload: React.FC<MultiImageProps> = ({
  label = "Multi Upload",
  labelColor = "",
  labelSize = "",

  imgPrevText = "Click to upload",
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
  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<File[]>([]);

  const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setImages([...images, ...Array.from(files)]);
    }
  };

  const removeImage = (index: number) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  return (
    <div className="col-6 col-sm-12 col-md-12 col-lg-6 col-xl-6 my-4">
      <div className="wlt-cutoff-multi-image-upload">
        <div className="multi-upload-container">
          <label
            className="multi-upload-label mb-2"
            style={{ color: labelColor || "", fontSize: labelSize || " " }}
          >
            {label}
          </label>
          <div
            className="multi-upload-box"
            id="multiUploadBox"
            style={{
              border: ` ${boxBorderColor || ""}`,
              borderRadius: ` ${boxBorderRadius || ""}`,
              width: ` ${width || ""} `,
              height: ` ${height || ""} `,
              backgroundColor: ` ${boxBgColor || ""} `,
            }}
          >
            <input
              type="file"
              accept="image/*"
              multiple
              hidden
              ref={inputRef}
              onChange={handleFilesChange}
            />

            {images.length === 0 ? (
              <div
                className="multi-upload-placeholder"
                onClick={() => inputRef.current?.click()}
              >
          <ICON.uploadImage />
                <div
                  className="gy-2"
                  style={{
                    color: imgPrevColor || "",
                    fontSize: imgPrevSize || "",
                  }}
                >
                  {imgPrevText}
                </div>
              </div>
            ) : (
              <div id="multiPreviewGallery">
                {images.map((file, idx) => (
                  <div className="multi-preview-wrapper" key={idx}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`preview-${idx}`}
                    />
                    <div
                      className="multi-remove-btn"
                      onClick={() => removeImage(idx)}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="10" cy="10" r="10" fill="#EBA928" />
                        <g clip-path="url(#clip0_1729_4157)">
                          <path
                            d="M14.0837 6.74047L13.2612 5.91797L10.0003 9.1788L6.73949 5.91797L5.91699 6.74047L9.17783 10.0013L5.91699 13.2621L6.73949 14.0846L10.0003 10.8238L13.2612 14.0846L14.0837 13.2621L10.8228 10.0013L14.0837 6.74047Z"
                            fill="white"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_1729_4157">
                            <rect
                              width="14"
                              height="14"
                              fill="white"
                              transform="translate(3 3)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div
              className="multi-upload-btn-wrapper"
              style={{ display: images.length > 0 ? "block" : "none" }}
            >
              <button
                className="multi-upload-btn"
                onClick={() => inputRef.current?.click()}
                style={{
                  backgroundColor: ` ${UploadMoreBgColor || ""}`,
                  color: `${UploadMoreColor || ""}`,
                  fontSize: `${UploadMoreSize || ""}`,
                  border: `${UploadMoreBorderColor || ""}`,
                }}
              >
                {UploadMoreText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WltCutoffMultiImageUpload;
