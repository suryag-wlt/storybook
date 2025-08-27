import React from "react";
import "./Wlt_Cutoff_Homepage_Layout.css";

const Navbar: React.FC<{ toggleSidebar: () => void }> = ({ toggleSidebar }) => (
  <div className="navbar navbar fixed-top flex-md-nowrap p-0 wlt-cutOff--navbar ms-sm-auto">
    <a href="#" className="menu" onClick={toggleSidebar}>
      <span className="px-4">
        <MenuIcon />
      </span>
    </a>
    <div className="flex-grow-1 mx-3 position-relative wlt_cutoff_navbar_searchBar">
      <span className="wlt_cutoff_navbar_searchBar_icon">
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder="Search"
        className="wlt_cutoff_navbar_searchBar_input w-100"
      />
    </div>
    <div className="wlt_cuttoff_nav-right-side">
      <ul>
        <li>
          <a href="#" className="no-underline">
            <span className="Live">Live</span>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider round"></span>
            </label>
          </a>
        </li>
        <li>
          <a href="#">
            <BellIcon />
          </a>
        </li>
        <li>
          <a href="#">
            <StoreIcon />
          </a>
        </li>
        <li>
          <div className="dropdown">
            <button className="dropbtn">
              Zara <span>Admin</span>
            </button>
            <div className="dropdown-content">
              <a href="#">Home</a>
              <a href="#">Profile</a>
              <a href="#">Settings</a>
            </div>
          </div>
        </li>
        <span>
          <DownArrowIcon />
        </span>
      </ul>
    </div>
  </div>
);

export default Navbar;

const MenuIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 12H21"
      stroke="#B7B7B7"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="round"
    />
    <path
      d="M3 6H21"
      stroke="#B7B7B7"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="round"
    />
    <path
      d="M3 18H21"
      stroke="#B7B7B7"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="round"
    />
  </svg>
);

const DownArrowIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 9L12 15L18 9"
      stroke="#979797"
      stroke-width="2"
      stroke-linecap="square"
    />
  </svg>
);
const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.74912 13.7501C9.40573 13.7501 10.0559 13.6208 10.6625 13.3695C11.2692 13.1182 11.8204 12.7499 12.2847 12.2856C12.7489 11.8213 13.1172 11.2701 13.3685 10.6635C13.6198 10.0569 13.7491 9.4067 13.7491 8.75009C13.7491 8.09348 13.6198 7.4433 13.3685 6.83668C13.1172 6.23005 12.7489 5.67885 12.2847 5.21456C11.8204 4.75027 11.2692 4.38197 10.6625 4.1307C10.0559 3.87942 9.40573 3.75009 8.74912 3.75009C7.42304 3.75009 6.15127 4.27688 5.21358 5.21456C4.2759 6.15224 3.74912 7.42401 3.74912 8.75009C3.74912 10.0762 4.2759 11.3479 5.21358 12.2856C6.15127 13.2233 7.42304 13.7501 8.74912 13.7501ZM14.0158 12.8384L16.9991 15.8218C17.0787 15.8987 17.1421 15.9907 17.1857 16.0924C17.2293 16.1941 17.2522 16.3035 17.2531 16.4141C17.2539 16.5248 17.2328 16.6345 17.1908 16.7369C17.1488 16.8392 17.0869 16.9322 17.0086 17.0104C16.9303 17.0886 16.8372 17.1504 16.7348 17.1922C16.6323 17.2341 16.5226 17.2551 16.4119 17.254C16.3013 17.253 16.192 17.2299 16.0903 17.1862C15.9887 17.1425 15.8968 17.0789 15.82 16.9993L12.8366 14.0159C11.497 15.0558 9.81145 15.5461 8.12308 15.3869C6.43471 15.2278 4.87045 14.4312 3.74874 13.1593C2.62703 11.8874 2.03219 10.2359 2.08531 8.54086C2.13842 6.84585 2.83551 5.23478 4.03466 4.03563C5.2338 2.83648 6.84487 2.1394 8.53989 2.08628C10.2349 2.03316 11.8865 2.62801 13.1583 3.74972C14.4302 4.87143 15.2268 6.43569 15.3859 8.12406C15.5451 9.81242 15.0548 11.498 14.015 12.8376L14.0158 12.8384Z"
      fill="#C8C8C8"
    />
  </svg>
);

const BellIcon = () => (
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
      d="M13.7295 21C13.5537 21.3031 13.3014 21.5547 12.9978 21.7295C12.6941 21.9044 12.3499 21.9965 11.9995 21.9965C11.6492 21.9965 11.3049 21.9044 11.0013 21.7295C10.6977 21.5547 10.4453 21.3031 10.2695 21"
      stroke="#1D1D1D"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
const StoreIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.4375 12.9375V19.5C20.4375 20.0178 20.0178 20.4375 19.5 20.4375H4.5C3.98224 20.4375 3.5625 20.0178 3.5625 19.5V12.9375H2.625V11.0625L3.5625 6.375H20.4375L21.375 11.0625V12.9375H20.4375ZM5.4375 12.9375V18.5625H18.5625V12.9375H5.4375ZM4.53713 11.0625H19.4629L18.9004 8.25H5.09963L4.53713 11.0625ZM6.375 13.875H13.875V16.6875H6.375V13.875ZM3.5625 3.5625H20.4375V5.4375H3.5625V3.5625Z"
      fill="#EBA928"
    />
  </svg>
);
