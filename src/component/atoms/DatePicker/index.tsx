import * as React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker as MUIDatePicker } from "@mui/x-date-pickers/DatePicker";
import { Dayjs } from "dayjs";
import './index.css'

interface MyDatePickerProps {
  label: string;
  placeholder?: string;
  value?: Dayjs | null;
  onChange: (date: Dayjs | null) => void;
  size?: "small" | "medium";
  width?: string;
  fontSize?: string;
  fontWeight?: string;
  disabled?: boolean;
  className?:string;
}

const WltDatePicker: React.FC<MyDatePickerProps> = ({
  label = "Date Picker",
  placeholder = "Select Date",
  value,
  onChange,
  size = "medium",
  width = "100%",
  fontSize = "14px",
  fontWeight = "400",
  disabled = false,
  className = "",
}) => {
  const [open, setOpen] = React.useState(false);
  const [currentView, setCurrentView] = React.useState<
    "year" | "month" | "day"
  >("day");
  const inputStyle =
    size === "small"
      ? { fontSize: "14px", padding: "6px 10px" }
      : { fontSize: fontSize, padding: "10px 14px" };

  return (
    <div style={{ width }} className={`${className || "wlt-cutoff-date-picker"}`}>
      <label
        style={{ fontSize, fontWeight, display: "block", marginBottom: 4 }}
      >
        {label}
      </label>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MUIDatePicker
          open={open}
          onOpen={() => !disabled && setOpen(true)}
          onClose={() => setOpen(false)}
          value={value}
          onChange={(date) => {
            onChange(date);
            if (currentView === "day") {
              setOpen(false);
            }
          }}
          onViewChange={(newView) => {
            setCurrentView(newView);
          }}
          format="DD/MM/YYYY"
          disabled={disabled}
          slotProps={{
            textField: {
              placeholder,
              size,
              fullWidth: true,
              InputProps: {
                onClick: () => !disabled && setOpen(true),
                style: inputStyle,
              },
            },
          }}
        />
      </LocalizationProvider>
    </div>
  );
};

export default WltDatePicker;
