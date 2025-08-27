import React from "react";
import Select, { StylesConfig } from "react-select";
import './index.css';

interface OptionType {
  value?: string;
  label?: string;
}


interface DropDownButtonProps {
  label?: string;
  placeholder?: string;
  options?: OptionType[];
  value?: OptionType | null;
  onChange: (selected: OptionType | null) => void;
  size?: 'sm' | 'md' | 'lg';
  isDisabled?: boolean;
  suffixLink?: string;
  suffixLabel?: string;     
  customSuffix?: React.ReactNode;
}

const WltCutoffDropDownButton: React.FC<DropDownButtonProps> = ({
  label = "Drop Down",
  placeholder = "Select an option",
  options,
  value,
  onChange,
  size = 'md',
  isDisabled = false,
  suffixLink,
  suffixLabel = "Sample",  
  
  customSuffix,
}) => {
  const customStyles: StylesConfig<OptionType, false> = {
    option: (provided, state) => ({
      ...provided,
      padding: "10px",
      cursor: "pointer",
      backgroundColor: state.isSelected
        ? "#ffff"
        : state.isFocused
        ? "#FEF9EE"
        : "transparent",
      color: state.isSelected ? "#EBA928" : "#333",
    }),
  };

  const getSizeClass = (size: 'sm' | 'md' | 'lg') => {
    switch (size) {
      case 'sm':
        return 'dropdown-width-sm';
      case 'lg':
        return 'dropdown-width-lg';
      case 'md':
      default:
        return 'dropdown-width-md';
    }
  };

  return (
    <div className={`wlt-cutoff-dropdown ${getSizeClass(size)}`}>
  <label htmlFor="dropdown_select" className="form-label">
    {label}
  </label>
  <div className="dropdown-wrapper">
    <Select
      id="dropdown_select"
      options={options}
      value={value}
      onChange={onChange}
      styles={customStyles}
      placeholder={placeholder}
      classNamePrefix="custom-select"
      isDisabled={isDisabled}
      isSearchable={false}
    />
 {customSuffix ? (
  <div className="custom-style">{customSuffix}</div>
) : suffixLink ? (
  <a
    href={isDisabled ? undefined : suffixLink}
    className={`input-group-text suffix ${isDisabled ? 'disabled-link' : ''}`}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => isDisabled && e.preventDefault()}
    aria-disabled={isDisabled}
  >
     <svg width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.333 5V6.667H4.167V15.833H13.333V11.667H15V16.667C15 17.127 14.627 17.5 14.167 17.5H3.333C2.873 17.5 2.5 17.127 2.5 16.667V5.833C2.5 5.373 2.873 5 3.333 5H8.333ZM17.5 2.5V9.167H15.833V5.344L9.339 11.839L8.161 10.661L14.654 4.167H10.833V2.5H17.5Z" fill="#EBA928"/>
        </svg>
    <span className="suffixlabel">{suffixLabel}</span>
  </a>
) : null}

  </div>
</div>

  )
};

export default WltCutoffDropDownButton;
