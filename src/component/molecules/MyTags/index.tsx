import React, { useState, useEffect } from "react";
import "./index.css";
import { ICON } from "../../../assets";
interface TagInputProps {
  label?: string;
  placeholder?: string;
  initialTags?: string[];
  onChange?: (tags: string[]) => void;
  className?: string;

  labelColor?: string;
  labelSize?: string;

  inputSize?: "small" | "medium" | "large";
  inputFontSize?: string;
  inputFontWeight?: string;

  tagBgColor?: string;
  tagTextColor?: string;
  tagBorderColor?: string;
  tagPadding?: string;
  tagMargin?: string;
  tagBorderRadius?: string;
}

const WltCutOffTagInput: React.FC<TagInputProps> = ({
  label = "Tags",
  placeholder = "Enter Tags",
  initialTags = ["Fashion"],
  onChange,
  className = "",

  labelColor,
  labelSize,

  inputSize = "",
  inputFontSize = "12px ",
  inputFontWeight,

  tagBgColor,
  tagTextColor,
  tagBorderColor,
  tagPadding,
  tagMargin,
  tagBorderRadius,
}) => {
  const [tags, setTags] = useState<string[]>(initialTags);
  const [inputValue, setInputValue] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);

  useEffect(() => {
    onChange?.(tags);
  }, [tags, onChange]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const newTag = inputValue.trim().toLowerCase();

      if (newTag && !tags.includes(newTag)) {
        const updatedTags = [...tags, newTag];
        setTags(updatedTags);
      }
      setInputValue("");
    }
  };

  const removeTag = (tag: string) => {
    const updatedTags = tags.filter((t) => t !== tag);
    setTags(updatedTags);
  };

  const getInputHeight = () => {
    switch (inputSize) {
      case "small":
        return "20px";
      case "large":
        return "50px";
      case "medium":
        return "30px";
      default:
        return "34px";
    }
  };

  return (
    <div className={`${className}`}>
      <div className="wlt-cutoff-tag-input">
        <div className="form-group mb-3">
          <label
            className="form-label"
            style={{
              color: labelColor || "",
              fontSize: labelSize || "",
              marginBottom: "",
            }}
          >
            {label}
          </label>
          <div className="input-group mb-3">
            <div
              className="tag-container"
              style={{
                minHeight: getInputHeight(),
              }}
            >
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="tag"
                  style={{
                    backgroundColor: tagBgColor,
                    color: tagTextColor,
                    border: tagBorderColor,
                    padding: tagPadding,
                    margin: tagMargin,
                    borderRadius: tagBorderRadius,
                    display: "",
                    alignItems: "",
                  }}
                >
                  {tag}
                  <span
                    className="remove-tag"
                    onClick={() => removeTag(tag)}
                    style={{ cursor: "pointer", marginLeft: "6px" }}
                  >
                    <ICON.close />
                  </span>
                </span>
              ))}

              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="tags-input-box"
                placeholder={!inputValue ? placeholder : ""}
                style={{
                  flex: 1,
                  border: "none",
                  outline: isFocused ? "none" : "",
                  fontSize: inputFontSize,
                  fontWeight: inputFontWeight,
                  height: getInputHeight(),
                  minWidth: "100px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WltCutOffTagInput;
