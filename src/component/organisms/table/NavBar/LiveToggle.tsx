import React from "react";
import "./Navbar.css";
interface LiveToggleProps {
  isLive: boolean;
  onToggle: () => void;
}

const LiveToggle: React.FC<LiveToggleProps> = ({ isLive, onToggle }) => {
  return (
    <div className="line-toggle-btn">
      <span className="small text-muted">{isLive ? "Live" : "Demo"}</span>
      <div className="form-check form-switch p-0">
        <label className="switch">
          <input type="checkbox" checked={isLive} onChange={onToggle} />
          <span className="slider round"></span>
        </label>
      </div>
    </div>
  );
};

export default LiveToggle;
