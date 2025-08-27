import React from "react";
import "./CouponSerach.css";
import { ICON } from "../../../assets";

interface CouponSearchProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: () => void;
  buttonText: string;
  buttonBgcolor?: string;
  buttonColor?: string;
  fontSize?: string;
}

const WltCouponSearch: React.FC<CouponSearchProps> = ({
  label = "Coupon Search",
  placeholder = "Enter Coupon Code",
  value,
  onChange,
  onSearch,
  buttonText = "Search",
  buttonBgcolor = "",
  buttonColor = "",
  fontSize = "",
}) => {
  return (
      <div className="wlt-cutoff-Coupon-Search">
        <div className="form-group">
          {label && <label className="form-label">{label}</label>}
          <div className="input-group">
            <span className="input-group-text border-end-0">
              <ICON.search />
            </span>
            <input
              type="text"
              className="form-control border-start-0 border-end-1"
              placeholder={placeholder}
              value={value}
              onChange={onChange}
            />
            <button
              style={{
                color: `${buttonColor || ""}`,
                fontSize: `${fontSize || ""}`,
                backgroundColor: `${buttonBgcolor || ""}`,
              }}
              type="button"
              className="input-group-text right-search-btn"
              onClick={onSearch}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
  );
};

export default WltCouponSearch;
