import React from "react";

interface LabelProps {
  title: string;
  className?: string;
  fontSize?: string;
  fontWeight?: string;
  color?: string;
}

const WltLabel: React.FC<LabelProps> = ({
  title,
  fontSize = "14px",
  fontWeight = "400",
  color = "black",
  className,
}) => {
  return (
    <label
      className={className}
      style={{
        fontSize,
        fontWeight,
        color,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "inline-block",
        maxWidth: "356px",
        maxLines:1
      }}
      title={title} 
    >
      {title}
    </label>
  );
};

export default WltLabel;
