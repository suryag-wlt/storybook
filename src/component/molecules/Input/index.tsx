import React, { useState } from "react";
import "./index.css";
import { ICON } from "../../../assets";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  name?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
  prefixIcon?: string;
  suffixIcon?: string;
  prefixText?: string;
  suffixText?: string;
}

const WltCutoffInput: React.FC<InputProps> = ({
  // label="",
  placeholder = "Enter value",
  required = false,
  className = "",
  name = "",
  type = "text",
  disabled = false,
  prefixIcon,
  suffixIcon,
  prefixText,
  suffixText,
}) => {
  const [names, setName] = useState("");
  const SuffixIcon = suffixIcon ? ICON[suffixIcon] : null;
  const SuffixText = suffixText ? ICON[suffixText] : null;
  const PrefixIcon = prefixIcon ? ICON[prefixIcon] : null;
  const PrefixText = prefixText ? ICON[prefixText] : null;
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    console.log("Input value:", e.target.value);
  };

  return (
    <div className={`form-group ${className}`}>
      <div
        className={`input-wrapper ${
          prefixIcon || prefixText ? "has-prefix" : ""
        } ${suffixIcon || suffixText ? "has-suffix" : ""}`}
      >
        {(prefixIcon || prefixText) && (
          <span className="input-icon prefix">
            {PrefixIcon && (
              <span className="prefix-icon">
                <PrefixIcon width={24} height={24} />
              </span>
            )}
            {PrefixText && (
              <span className="prefix-text">
                <PrefixText width={24} height={24} />
              </span>
            )}
          </span>
        )}

        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          value={names}
          onChange={handleInputChange}
          className="form-control"
        />

        {(SuffixIcon || suffixText) && (
          <span className="input-icon suffix">
            {SuffixText && (
              <span className="suffix-text">
                <SuffixText width={24} height={24} />
              </span>
            )}
            {SuffixIcon && (
              <span className="suffix-icon">
                <SuffixIcon width={24} height={24} />
              </span>
            )}
          </span>
        )}
      </div>
    </div>
  );
};

export default WltCutoffInput;
