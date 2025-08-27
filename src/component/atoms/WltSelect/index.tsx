import React, { useState, useRef, useEffect } from "react";
import "./select.css";
import { ICON } from "../../../assets";

type Option = { label: string; value: string | number };

type WltSelectProps = {
  label?: string;
  options: Option[];
  value?: string | number;
  onChange: (value: string | number) => void;
  disabled?: boolean;
  name?: string;
  className?: string;
};

const WltSelect: React.FC<WltSelectProps> = ({
  label,
  options,
  value,
  onChange,
  disabled = false,

  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = (e: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`wlt-custom-select ${className}`} ref={dropdownRef}>
      {label && <label className="wlt-label">{label}</label>}

      <div
        className={`wlt-select-box  ${disabled ? "disabled" : ""}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span>{selectedOption?.label || "Select..."}</span>
        <span className="wlt-arrow"><ICON.downArrow style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        }} /></span>
      </div>

      {isOpen && (
        <ul className="wlt-options-list">
          {options.map((opt, index) => (
            <li
              key={index}
              className={`wlt-option ${opt.value === value ? "selected" : ""} `}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WltSelect;
