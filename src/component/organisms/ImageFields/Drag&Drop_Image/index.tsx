import React, { useRef, useState, useEffect } from "react";
import './index.css'
interface DragandDropImageProps {
  label?: string;
  labelColor?: string;
  labelSize?: string;

  imgPrevText?: string;
  imgPrevColor?: string;
  imgPrevSize?: string;
  imgPrevSpanText?: string;
  imgPrevSpanColor?: string;

  aferImgPrevText?: string;
  afterImgPrevSpanText?: string;

  boxWidth?: string;
  boxHeight?: string;
  boxBgColor?: string;
  boxBorderRadius?: string;
  boxBorder?: string;

  imgGridHeight?: string;
  imgGridWidth?: string;
  imgGridGap?: string;
  imgGridBoxRadius?: string;
}

const WltCutoffDrapandDropImgUpload: React.FC<DragandDropImageProps> = ({
  label = "",
  labelColor = "",
  labelSize = "",

  imgPrevText = "Drop images to upload or ",
  imgPrevColor = "",
  imgPrevSize = "",

  imgPrevSpanText = "Browse",
  imgPrevSpanColor = "",

  aferImgPrevText = " Drop files to upload or ",
  afterImgPrevSpanText = "Browse",

  boxWidth = "",
  boxHeight = "",
  boxBgColor = "",
  boxBorderRadius = "",
  boxBorder = "",

  imgGridHeight = "",
  imgGridWidth = "",
  imgGridGap = "",
  imgGridBoxRadius = "",
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null); // <-- Add ref for scrollable div
  const [images, setImages] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return; // Only respond to vertical scroll
      e.preventDefault();
      scrollContainer.scrollLeft += e.deltaY; // Scroll horizontally
    };

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      scrollContainer.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    fileArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const triggerInput = () => {
    inputRef.current?.click();
  };
   
  return (
    <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 my-4">
      <div className="wlt-cutoff-drag-drop-image-upload mb-5">
        <div className="container">
          <label
            className="form-label mb-2"
            style={{
              color: `${labelColor || " "}`,
              fontSize: `${labelSize || ""}`,
            }}
          >
            {label}
          </label>

          <div
            className={`image-upload-section ${isDragging ? "dragover" : ""}`}
            id="uploadDropZone"
            onClick={triggerInput}
            onDragEnter={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            style={{
              width: `${boxWidth || " "}`,
              height: `${boxHeight || " "}`,
              backgroundColor: `${boxBgColor || " "}`,
              border: `${boxBorder || " "}`,
              borderRadius: `${boxBorderRadius || " "}`,
            }}
          >
            <input
              type="file"
              ref={inputRef}
              id="uploadInput"
              accept="image/*"
              multiple
              name="DragandDropImage"
              hidden
              onChange={(e) => {
                handleFiles(e.target.files);
                if (inputRef.current) inputRef.current.value = "";
              }}
            />

            {images.length === 0 ? (
              <div
                className="upload-icon-wrapper"
                id="uploadPlaceholder"
                style={{
                  color: `${imgPrevColor || " "}`,
                  fontSize: `${imgPrevSize || " "}`,
                }}
              >
                {imgPrevText}
                <span
                  style={{
                    color: `${imgPrevSpanColor || " "}`,
                    fontSize: `${imgPrevSize || " "}`,
                  }}
                >
                  {imgPrevSpanText}
                </span>
              </div>
            ) : (
              <div
                id="uploadAgain"
                className="upload-again-box"
                style={{
                  color: `${imgPrevColor || " "}`,
                  fontSize: `${imgPrevSize || " "}`,
                }}
              >
                {aferImgPrevText}
                <span
                  style={{
                    color: `${imgPrevSpanColor || " "}`,
                    fontSize: `${imgPrevSize || " "}`,
                  }}
                >
                  {afterImgPrevSpanText}
                </span>
              </div>
            )}

            <div
              id="uploadedImages"
              className="uploaded-images-preview"
              ref={scrollRef}
              style={{
                gap: `${imgGridGap || ""}`,
                height: `${imgGridHeight || ""}`,
              }}
            >
              {images.map((src, index) => (
                <div
                  key={index}
                  className="uploaded-wrapper"
                  style={{
                    width: `${imgGridWidth || ""}`,
                    borderRadius: `${imgGridBoxRadius || ""}`,
                  }}
                >
                  <img
                    src={src}
                    alt={`Upload ${index}`}
                    style={{
                      borderRadius: `${imgGridBoxRadius || ""}`,
                    }}
                  />
                  <span
                    className="remove-uploaded"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(index);
                    }}
                    dangerouslySetInnerHTML={{
                      __html: `
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="0.757812" width="16.0379" height="16.0906" rx="8.01895" fill="#EBA928"/>
                          <path d="M11.5879 5.26038L6.01807 10.8302" stroke="white" stroke-width="1.23774" stroke-linecap="square" stroke-linejoin="round"/>
                          <path d="M6.01807 5.26038L11.5879 10.8302" stroke="white" stroke-width="1.23774" stroke-linecap="square" stroke-linejoin="round"/>
                        </svg>
                      `,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WltCutoffDrapandDropImgUpload;
