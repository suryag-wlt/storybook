import React, { useState } from "react";
import "./index.css";
import WltCutoffLabel from "../WltLabel";

interface StoreTiming {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  text?:string,
}

interface DisplayTimeProps {
  label?: string;
  labelColor?: string;
  labelFontSize?: string;
  labelFontWeight?: string;
  days?: string[];
  dayLabels?: Record<string, string>;
  dayLabelColor?: string;
  dayLabelFontSize?: string;
  dayLabelFontWeight?: string;
  dayColWidth?: string;
  timeInputColor?: string;
  timePickerWidth?: string;
  className?:string,
}

const WltcutoffDisplayTime: React.FC<DisplayTimeProps> = ({
  // label = "Display Time",
  // labelColor = "",
  // labelFontSize = "",
  // labelFontWeight = "",
className,
  days,
  dayLabels = {},
  dayLabelColor = "",
  dayLabelFontSize = "",
  dayLabelFontWeight = "",
  dayColWidth = "",
  timeInputColor = "",
  timePickerWidth = "",
}) => {
  const initialState: Record<string, StoreTiming> = {
    monday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    tuesday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    wednesday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    thursday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    friday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    saturday: { isOpen: true, openTime: "09:00 AM", closeTime: "06:00 PM" },
    sunday: { isOpen: false, openTime: "09:00 AM", closeTime: "06:00 PM" },
  };

  const [storeTimes] = useState(initialState);

  const activeDays = days && days.length > 0 ? days : Object.keys(initialState);

  return (
    <div className="wlt-cutoff-Display-time">
      <WltCutoffLabel title="Display Time" />
      <div className="container">
        {activeDays.map((day) => {
          const { isOpen, openTime, closeTime } = storeTimes[day];
          return (
            <div
              key={day}
              className="row mt-2 align-items-center day-toggle-time-row"
            >
              <div
                className="col-2"
                style={{
                  width: `${dayColWidth || ""}`,
                }}
              >
                <label
                  className="form-label text-start"
                  style={{
                    color: `${dayLabelColor || ""}`,
                    fontSize: `${dayLabelFontSize || ""}`,
                    fontWeight: `${dayLabelFontWeight || ""}`,
                  }}
                >
                  {dayLabels[day] || day.charAt(0).toUpperCase() + day.slice(1)}
                </label>
              </div>

              <div
                className="col-8 timing-inputs"
                id={`time-${day}`}
                style={{
                  width: `${timePickerWidth || ""}`,
                }}
              >
                <div className="row">
                  <div className="col-6">
                    <div className="input-group">
                      <input
                        style={{
                          color: `${timeInputColor || ""}`,
                          fontSize: `${dayLabelFontSize || ""}`,
                          fontWeight: `${dayLabelFontWeight || ""}`,
                        }}
                        className="form-control time-picker"
                        value={isOpen ? openTime : "Closed"}
                        disabled
                      />
                    </div>
                  </div>
                  {isOpen && (
                    <div className="col-6">
                      <div className="input-group">
                        <input
                          style={{
                            color: `${timeInputColor || ""}`,
                            fontSize: `${dayLabelFontSize || ""}`,
                            fontWeight: `${dayLabelFontWeight || ""}`,
                          }}
                          className="form-control time-picker"
                          value={closeTime}
                          disabled
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WltcutoffDisplayTime;
