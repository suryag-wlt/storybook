/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect, FC } from "react";
import "./index.css";

interface TimePickerPopupProps {
  onChange?: (time: string) => void;
  placeholder?: string;
  initialHour?: string;
  initialMinute?: string;
  initialAmpm?: "AM" | "PM";

  label: string;

  color?: string;
  disabled?: boolean ;
  width?: string;
  fontSize?: string;
  fontWeight?: string;
  border?: string;
}

const WltTimePicker: FC<TimePickerPopupProps> = ({
  onChange,
  initialHour = "",
  initialMinute = "",
  initialAmpm = "AM",

  label = "Time Picker",
  placeholder = "Choose Time",
  color = "",
  disabled = false,
  width = "",
  fontSize = "",
  fontWeight = "",
  border = "",
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [hour, setHour] = useState<string>(initialHour);
  const [minute, setMinute] = useState<string>(initialMinute);
  const [ampm, setAmpm] = useState<"AM" | "PM">(initialAmpm);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const colonRef = useRef<HTMLDivElement>(null);
  const ampmRef = useRef<HTMLDivElement>(null);

  const formattedTime = hour && minute ? `${hour}:${minute} ${ampm}` : "";

  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const minutes = Array.from({ length: 60 }, (_, i) =>
    String(i).padStart(2, "0")
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShowPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const syncColonScroll =
    (ref: React.RefObject<HTMLDivElement | null>) => () => {
      if (colonRef.current && ref.current) {
        colonRef.current.scrollTop = ref.current.scrollTop;
      }
    };
  useEffect(() => {
    if (hour && minute && ampm && onChange) {
      const time = `${hour}:${minute} ${ampm}`;
      onChange(time);
    }
  }, [hour, minute, ampm]);

  return (
    <div className="time_picker">
      <div className="wlt-cutoff-time-input">
        <label
          className="form-label"
          style={{
            color: `${color || ""}`,
            fontSize: `${fontSize || ""}`,
            fontWeight: `${fontWeight || ""}`,
    
          }}
        >
          {label}
        </label>
        <div className="form-group mb-3">
          <div
            className="time-picker-wrapper"
            ref={wrapperRef}
            style={{
              width: `${width || ""}`,           
            }}
          >
            <input
              readOnly
              value={formattedTime}
              className="time-picker-input"
              onClick={() => setShowPicker(!showPicker)}
              placeholder={placeholder}
              disabled={disabled}
               style={{
              border: `${border || ""}`,
            }}
            />
            <span className="time-picker-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                  stroke="#B7B7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 6V12L16 14"
                  stroke="#B7B7B7"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            {showPicker && (
              <div className="time-picker-popup">
                <div
                  className="time-picker-column"
                  ref={hourRef}
                  onScroll={syncColonScroll(hourRef)}
                >
                  {hours.map((h) => (
                    <div
                      key={h}
                      data-value={h}
                      className={`time-picker-option ${
                        h === hour ? "selected" : ""
                      }`}
                      onClick={() => setHour(h)}
                    >
                      {h}
                    </div>
                  ))}
                  <div className="space_div"></div>
                </div>

                <div className="time-picker-colon-column" ref={colonRef}>
                  {hours.map((_, i) => (
                    <div key={i} className="time-picker-colon">
                      :
                    </div>
                  ))}
                  <div className="space_div"></div>
                </div>

                <div className="time-picker-column" ref={minuteRef}>
                  {minutes.map((m) => (
                    <div
                      key={m}
                      data-value={m}
                      className={`time-picker-option ${
                        m === minute ? "selected" : ""
                      }`}
                      onClick={() => setMinute(m)}
                    >
                      {m}
                    </div>
                  ))}
                  <div className="space_div"></div>
                </div>

                <div className="time-picker-column ampm-column" ref={ampmRef}>
                  {["AM", "PM"].map((a) => (
                    <div
                      key={a}
                      data-value={a}
                      className={`time-picker-option ${
                        a === "AM" ? "col_am" : "col_pm"
                      } ${a === ampm ? "selected" : ""}`}
                      onClick={() => setAmpm(a as "AM" | "PM")}
                    >
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WltTimePicker;
