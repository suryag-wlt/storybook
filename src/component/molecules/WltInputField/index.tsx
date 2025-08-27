import React, { useState } from "react";
import WltCutoffLabel from "../../atoms/WltLabel";
import WltInput from "../../atoms/WltInput";
import "./InputField.css";
import { ICON } from "../../../assets";

interface InputFieldProps {
  title: string;
  titleFontSize?: string;
  placeholder?: string;
  type?: string;
  name?: string;
  value?: string;
  className?: string;
  readOnly?: boolean;
  required?: boolean;
  disabled?: boolean;
  fontSize?: string;
  fontWeight?: string;
  color?: string;
  border?: string;
  padding?: string;
  borderRadius?: string;
  width?: string;
  height?: string;
  backgroundColor?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  prefixText?: React.ReactNode;
  suffixText?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
  onSuffixClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  onPrefixClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
}


const WltInputField: React.FC<InputFieldProps> = ({
  title,
  titleFontSize,
  placeholder,
  type = "text",
  name,
  value,
  className = "",
  readOnly,
  required,
  disabled = false,
  fontSize,
  fontWeight,
  color,
  border,
  padding,
  borderRadius,
  width,
  height,
  backgroundColor,
  prefixIcon,
  suffixIcon,
  prefixText,
  suffixText,
  onChange,
  onClick,
  onSuffixClick,
  onPrefixClick,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === "password";
  const actualType = isPasswordType
    ? showPassword
      ? "text"
      : "password"
    : type;

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="mt-1">
      {title && (
        <WltCutoffLabel title={title} fontSize={titleFontSize} className="" />
      )}
      <div
        className={`input-wrapper ${prefixIcon || prefixText ? "prefix" : ""} ${
          suffixIcon || suffixText || isPasswordType ? "suffix" : ""
        }`}
      >
        {(prefixIcon || prefixText) && (
          <span className="input-icon prefix" onClick={onPrefixClick}>
            {prefixIcon && <span className="prefix-icon">{prefixIcon}</span>}
            {prefixText && <span className="prefix-text">{prefixText}</span>}
          </span>
        )}
        
        <WltInput
          placeholder={placeholder}
          type={actualType}
          name={name}
          value={value}
          className={`form-control ${className} `}
          readOnly={readOnly}
          required={required}
          disabled={disabled}
          fontSize={fontSize}
          fontWeight={fontWeight}
          color={color}
          border={border}
          padding={padding}
          borderRadius={borderRadius}
          width={width}
          height={height}
          backgroundColor={backgroundColor}
          onChange={onChange}
          onClick={onClick}
        />

        {(suffixText || suffixIcon || isPasswordType) && (
          <span
            className="input-icon suffix"
            onClick={isPasswordType ? togglePassword : onSuffixClick}
          >
            {suffixText && <span className="suffix-text">{suffixText}</span>}
            {isPasswordType ? (
              <span className="password-icon">
                {showPassword ? <ICON.eyeOpen /> : <ICON.eyeClose />}
              </span>
            ) : (
              suffixIcon && <span className="suffix-icon">{suffixIcon}</span>
            )}
          </span>
        )}
      </div>
    </div>
  );
};

export default WltInputField;
