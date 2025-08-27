import React, { useRef, useState } from "react";
import "./index.css";
import { ICON } from "../../../assets";

interface CopyInputProps {
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  onCopy?: (copiedText: string) => void;
  width?: string;
  fontSize?: string;
  fontWeight?: number;
}

const WltCopyInput: React.FC<CopyInputProps> = ({
  label = "Copy Input",
  placeholder = "Paste URL or text here",
  defaultValue = "",
  onCopy,
  width = "250px",
  fontSize = "14px",
  fontWeight = 400,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const input = inputRef.current;
    if (!input || input.value.trim() === "") {
      alert("Please enter something before copying!");
      return;
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(input.value).then(() => {
        setCopied(true);
        onCopy?.(input.value);
        setTimeout(() => setCopied(false), 2000);
      });
    } else {
      input.select();
      document.execCommand("copy");
      setCopied(true);
      onCopy?.(input.value);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="wlt-cutoff-copy-input"
      style={{ width }}
    >
      <div className="form-group mb-3">
        <label htmlFor="copyInput" className="form-label text-start">
          {label}
        </label>
        <div className="input-group">
          <input
            type="text"
            id="copyInput"
            name="copyinput"
            ref={inputRef}
            className="form-control"
            placeholder={placeholder}
            defaultValue={defaultValue}
            style={{
              fontSize,
              fontWeight,
            }}
          />
          <span className="input-group-text" onClick={handleCopy}>
            <ICON.copy className={copied ? "copied" : "default"} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default WltCopyInput;
