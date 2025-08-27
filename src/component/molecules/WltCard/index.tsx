import React from "react";
import "./card.css";
import WltLabel from "../../atoms/WltLabel";

interface CardProps {
  title: string;
  fontSize?: string;
  color?: string;
  description?: string;
  descriptionfontSize?: string;
  descriptioncolor?: string;
  value: string;
  valuefontSize?: string;
  valuecolor?: string;
  iconBg?: string;
  bgColor?: string;
  icon: React.ReactNode;
}

const WltCard: React.FC<CardProps> = ({
  title ,
  fontSize = "14px",
  color = "#000000",
  description = "",
  descriptioncolor="#979797",
  descriptionfontSize = "14px",
  valuefontSize,
  valuecolor,
  value,
  bgColor,
  icon,
  iconBg = "#FFFFFF",
}) => {
  return (
    <div className="card" style={{
          background: bgColor,
        }}>
      <div className="card-title">
        <WltLabel
          title={title}
          className="wlt-card-title-text"
          fontSize={fontSize}
          color={color}
        />
        {description && (
          <span
            style={{ fontSize: descriptionfontSize, color: descriptioncolor }}
          >
            {description}
          </span>
        )}
      </div>

      <div
        className="card_body"
        
      >
        <div className="card-body-icon" style={{ backgroundColor: iconBg }}>
          {icon}
        </div>
        <span className="card_amount">
          <h1 style={{ fontSize: valuefontSize, color: valuecolor }}>
            {value}
          </h1>
        </span>
      </div>
    </div>
  );
};

export default WltCard;
