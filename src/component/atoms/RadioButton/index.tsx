import React from "react";
import'./index.css'
interface Option {
  label: string;
  value: string;
}
interface FormFieldProps {
  options: Option[];
  name?: string;
  selectedValue?: string;
  onChange: (value: string) => void;
}

const WltCutoffRadioButton: React.FC<FormFieldProps> = ({
  options,
  name,
  selectedValue,
  onChange,
  
  
}) => {
  return (
      <div className="wlt-cutoff-radio-button">
        <div className="form-group">
          <label className="radio-button">Radio Button</label>
          <div className="row">
            <div className="col-12">
              <div className="d-flex">
                {options.map((option) => (
                  <>
                    <div className="form-check mx-2">
                      <input
                        className="form-check-input"
                        type="radio"
                        name={name}

                        id={option.value}
                        value={option.value}
                        checked={selectedValue === option.value}
                        onChange={() => onChange(option.value)}
                      />
                      <label
                        className="form-check-label"
                        htmlFor={option.value}
                      >
                        {option.label}
                      </label>
                    </div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

  );
};

export default WltCutoffRadioButton;
