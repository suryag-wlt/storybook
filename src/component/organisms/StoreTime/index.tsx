import React, { useState } from "react";
import './index.css'
import WltTimePicker from "../../molecules/TimePicker";
interface StoreTiming {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

interface StoreTimingProps {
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

  toggleColWidth?:string,
  openText?: string;
  openTextColor?: string;

  closeText?: string;
  closeTextColor?: string;

  timePickerWidth?: string;
}

const WltCutoffStoreTime: React.FC<StoreTimingProps> = ({
  label = "Store Time",
  labelColor = "",
  labelFontSize = "",
  labelFontWeight = "",
  days,
  dayLabels = {},
  dayLabelColor = "",
  dayLabelFontSize = "",
  dayLabelFontWeight = "",
  dayColWidth = "",

  toggleColWidth="",
  openText = "Open",
  openTextColor = "",
  closeText = "Close",
  closeTextColor = "",

  timePickerWidth = "",
}) => {
  const initialState: Record<string, StoreTiming> = {
    monday: { isOpen: true, openTime: "", closeTime: "" },
    tuesday: { isOpen: true, openTime: "", closeTime: "" },
    wednesday: { isOpen: true, openTime: "", closeTime: "" },
    thursday: { isOpen: true, openTime: "", closeTime: "" },
    friday: { isOpen: true, openTime: "", closeTime: "" },
    saturday: { isOpen: true, openTime: "", closeTime: "" },
    sunday: { isOpen: true, openTime: "", closeTime: "" },
  };

  const [storeTimes, setStoreTimes] = useState(initialState);

  const handleToggleChange = (day: string) => {
    setStoreTimes((prev) => ({
      ...prev,
      [day]: { ...prev[day], isOpen: !prev[day].isOpen },
    }));
  };

  const handleTimeChange = (
    day: string,
    type: "openTime" | "closeTime",
    value: string
  ) => {
    setStoreTimes((prev) => ({
      ...prev,
      [day]: { ...prev[day], [type]: value },
    }));
  };

  const activeDays = days && days.length > 0 ? days : Object.keys(initialState);

  return (
    <div className="wlt-cutoff-store-time">
      <label
        className="form-label-main-text"
        style={{
          color: `${labelColor || ""}`,
          fontSize: `${labelFontSize || ""}`,
          fontWeight: `${labelFontWeight || ""}`,
        }}
      >
        {label}
      </label>

      <div className="container">
        {activeDays.map((day) => {
          const timing = storeTimes[day];
          if (!timing) return null;

          const { isOpen } = timing;

          return (
            <div
              className="row mt-2 align-items-center day-toggle-time-row"
              key={day}
              data-day={day}
            >
              <div
                className="col-2"
                style={{
                  width: `${dayColWidth || ""}`,
                }}
              >
                <label
                  className="form-label"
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
                className="col-2"
                style={{
                  width: `${toggleColWidth || ""}`,
                }}
              >
                <div className="row">
                  <div className="col-6">
                    <div className="toggle-buttons text-start">
                      <div className="toggle">
                        <input
                          type="checkbox"
                          id={`toggle-${day}`}
                          className="toggle__input day-toggle"
                          checked={isOpen}
                          onChange={() => handleToggleChange(day)}
                        />
                        <label
                          htmlFor={`toggle-${day}`}
                          className="toggle__label"
                        ></label>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <span
                      className="ms-2"
                      style={{
                        color: isOpen
                          ? openTextColor || ""
                          : closeTextColor || "",
                        fontSize: `${dayLabelFontSize || ""}`,
                        fontWeight: `${dayLabelFontWeight || ""}`,
                      }}
                    >
                      {isOpen ? openText : closeText}
                    </span>
                  </div>
                </div>
              </div>

              {isOpen && (
                <div
                  className="col-8 timing-inputs"
                  id={`time-${day}`}
                  style={{
                    width: `${timePickerWidth || ""}`,
                  }}
                >
                  <div className="row">
                    <div className="col-6">
                      <WltTimePicker label="Choose"
                        onChange={(value: string) =>
                          handleTimeChange(day, "openTime", value)
                        }
                      />
                    </div>
                    <div className="col-6">
                      <WltTimePicker label="Choose"
                        onChange={(value: string) =>
                          handleTimeChange(day, "closeTime", value)
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WltCutoffStoreTime;
