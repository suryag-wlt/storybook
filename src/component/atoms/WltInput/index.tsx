import React from "react";
import "./Input.css";
interface InputProps {
  placeholder?: string;
  type: string;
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

  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
}

const WltInput: React.FC<InputProps> = ({
  placeholder = "Enter text",
  type = "text",
  name,
  value,
  className = "form-control",
  readOnly,
  required,
  disabled,
  fontSize = "14px",
  fontWeight = "400",
  color = "#1D1D1D",
  border = "1px solid #D9D9D9",
  padding = "10px",
  borderRadius = "4px",
  width = "356px",
  height = "44px",
  backgroundColor = "#FFFFFF",

  onChange,
  onClick,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      onClick={onClick}
      className={`form-control ${className}`}
      readOnly={readOnly}
      required={required}
      disabled={disabled}
      style={{
        fontSize,
        fontWeight,
        color,
        border,
        padding,
        borderRadius,
        width,
        height,
        backgroundColor,
      }}
    />
  );
};

export default WltInput;
