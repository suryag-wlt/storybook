import "./index.css";

export interface ButtonProps {
  label: React.ReactNode;

  size?: "small" | "medium" | "large";
  primary?: boolean;
  backgroundColor?: string;
  className: string;
  onClick?: () => void;
}

export const WltCutoffButton = ({
  label,
  size = "small",
  primary = false,
  onClick,
  className = "",
 

  
}: ButtonProps) => {
  const mode = primary ? "my-button--primary" : "my-button--secondary";
  return (
    <button
      className={["my-button", `my-button--${size}`, mode, className].join(" ")}
      onClick={onClick}
    >
      {label} 
    </button>
  );
};
