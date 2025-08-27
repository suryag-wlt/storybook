/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import "./Wlt_Cutoff_Homepage_Layout.css";
import { Link } from "react-router-dom";
import { ICON } from "../../assets";

type SidebarProps = {
  isCollapsed: boolean;
  isHidden: boolean;
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, isHidden }) => {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const [wasSubmenuOpen, setWasSubmenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  useEffect(() => {
    if (isCollapsed) {
      setWasSubmenuOpen(isSubmenuOpen);
      setIsSubmenuOpen(false);
    } else {
      setIsSubmenuOpen(wasSubmenuOpen);
    }
  }, [isCollapsed]);

  const handleActive = (key: string) => {
    setActiveMenu(key);
    if (key !== "coupons1" && key !== "coupons2") {
      setIsSubmenuOpen(false);
    }
  };

  return (
    <div
      className={`sidebar ${isCollapsed ? "collapsed" : ""} ${
        isHidden ? "hidden" : ""
      }`}
      id="sidebar"
    >
      <div className="wlt_cutoff_logo">
        <span className="icon">
          <ICON.logo />
        </span>
        <span className="wlt_cutoff_listItem_text px-3">
          <ICON.logoText />
        </span>
      </div>

      <ul className="wlt_cutoff_menulist">
        <li
          className={activeMenu === "dashboard" ? "active-menu" : ""}
          onClick={() => handleActive("dashboard")}
        >
          <Link to="/">
            <span className="icon px-3">
              <ICON.dash />
            </span>
            <span className="wlt_cutoff_listItem_text">Dashboard</span>
          </Link>
        </li>
        <li className={`has-submenu ${isSubmenuOpen ? "active-menu" : ""}`}>
          <Link
            to="#"
            onClick={(e) => {
              e.preventDefault();
              if (!isCollapsed) {
                setIsSubmenuOpen(!isSubmenuOpen);
              }
            }}
            className="submenu-toggle"
          >
            <span className="icon px-3">
              <ICON.notification />
            </span>
            <span className="wlt_cutoff_listItem_text">Offers</span>
            <span
              className={`icon px-4 notify-arrow wlt_cutoff_listItem_text ${
                isSubmenuOpen ? "rotate-up" : "rotate-down"
              }`}
            >
              {isSubmenuOpen ? <ICON.arrowUp /> : <ICON.arrowDown />}
            </span>
          </Link>
          <div className="wlt_cutoff_submenu_list" id="submenu-text">
            <ul className={`submenu ${isSubmenuOpen ? "show" : ""}`}>
              <li
                className={`submenu_nav-item ${
                  activeMenu === "coupons1" ? "active-submenu" : ""
                }`}
                onClick={() => handleActive("coupons1")}
              >
                <Link to="/offer" className="submenu_nav-link">
                  Coupons
                </Link>
              </li>
            </ul>
          </div>
        </li>
        <li
          className={activeMenu === "subscribers" ? "active-menu" : ""}
          onClick={() => handleActive("subscribers")}
        >
          <Link to="/subscribers">
            <span className="icon px-3">
              <ICON.has />
            </span>
            <span className="wlt_cutoff_listItem_text">Subscribers</span>
          </Link>
        </li>
        <li
          className={activeMenu === "chat" ? "active-menu" : ""}
          onClick={() => handleActive("chat")}
        >
          <Link to="/chat">
            {" "}
            <span className="icon px-3">
              <ICON.chat />
            </span>
            <span className="wlt_cutoff_listItem_text">Chat</span>
          </Link>
        </li>
        <li
          className={activeMenu === "store" ? "active-menu" : ""}
          onClick={() => handleActive("store")}
        >
          <Link to="/store">
            {" "}
            <span className="icon px-3">
              <ICON.store />
            </span>
            <span className="wlt_cutoff_listItem_text">Store</span>
          </Link>
        </li>
        <li
          className={activeMenu === "rating" ? "active-menu" : ""}
          onClick={() => handleActive("rating")}
        >
          <Link to="/ratingreview">
            <span className="icon  px-3">
              <ICON.review />
            </span>
            <span className="wlt_cutoff_listItem_text">Rating & Review</span>
          </Link>
        </li>
      </ul>

      <div>
        <a
          className={`Wlt_cutoff_logout px-4 ${
            activeMenu === "logout" ? "active-menu" : ""
          }`}
          href="#"
          onClick={() => handleActive("logout")}
        >
          <span className="icon">
            <ICON.logout />
          </span>
          <span className="wlt_cutoff_listItem_text">Logout</span>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
