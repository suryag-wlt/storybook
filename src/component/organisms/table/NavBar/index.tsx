import React from "react";
import "./Navbar.css";
import LiveToggle from "./LiveToggle";

interface NavBarProps {
  isLive: boolean;
  onToggleLive: () => void;
  username: string;
  role: string;
  searchPlaceholder?: string;
}

const NavBar: React.FC<NavBarProps> = ({
  isLive,
  onToggleLive,
  username,
  role,
  searchPlaceholder = "Search",

  
}) => {
  return (
    <div className="wlt-cutoff-navbar">
      <nav className="navbar">
        <div className="row navbar-row">
          <div className="col-2">
            <div className="menu-icon">
            
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12H21"
                  stroke="#B7B7B7"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <path
                  d="M3 6H21"
                  stroke="#B7B7B7"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <path
                  d="M3 18H21"
                  stroke="#B7B7B7"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </div>

          <div className="col-6">
            <div className="wlt-cutoff-search-input input-group">
              <span className="input-group-text">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.5233 12.4626L16.7353 15.6746L15.6746 16.7353L12.4626 13.5233C11.3077 14.4473 9.843 15 8.25 15C4.524 15 1.5 11.976 1.5 8.25C1.5 4.524 4.524 1.5 8.25 1.5C11.976 1.5 15 4.524 15 8.25C15 9.843 14.4473 11.3077 13.5233 12.4626ZM12.0185 11.9061C12.9356 10.9609 13.5 9.6717 13.5 8.25C13.5 5.34938 11.1506 3 8.25 3C5.34938 3 3 5.34938 3 8.25C3 11.1506 5.34938 13.5 8.25 13.5C9.6717 13.5 10.9609 12.9356 11.9061 12.0185L12.0185 11.9061Z"
                    fill="#979797"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="search-input"
              />
            </div>
          </div>

          <div className="col-4">
            <div className="nav-right-side">
              <ul className="d-flex">
                <li>
                   <LiveToggle isLive={isLive} onToggle={onToggleLive} />
                </li>
                <li>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
                      stroke="#1D1D1D"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="bevel"
                    />
                    <path
                      d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
                      stroke="#1D1D1D"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </li>
                <li>
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r="19.5"
                      fill="white"
                      stroke="#EEEEEE"
                    />
                    <path
                      d="M28.4375 20.9375V27.5C28.4375 28.0178 28.0178 28.4375 27.5 28.4375H12.5C11.9822 28.4375 11.5625 28.0178 11.5625 27.5V20.9375H10.625V19.0625L11.5625 14.375H28.4375L29.375 19.0625V20.9375H28.4375ZM13.4375 20.9375V26.5625H26.5625V20.9375H13.4375ZM12.5371 19.0625H27.4629L26.9004 16.25H13.0996L12.5371 19.0625ZM14.375 21.875H21.875V24.6875H14.375V21.875ZM11.5625 11.5625H28.4375V13.4375H11.5625V11.5625Z"
                      fill="#EBA928"
                    />
                  </svg>
                </li>
                <li className="wlt-cutoff-nav-profile">
                  <div className="dropdown">
                    <button className="dropbtn">
                      {username} <span>{role}</span>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M6 9L12 15L18 9"
                          stroke="#979797"
                          strokeWidth="2"
                          strokeLinecap="square"
                        />
                      </svg>
                    </button>
                    <div className="dropdown-content">
                     
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
