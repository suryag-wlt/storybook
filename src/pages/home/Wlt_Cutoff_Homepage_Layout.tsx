import React, {ReactNode, useState, useEffect} from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./Wlt_Cutoff_Homepage_Layout.css";
type LayoutProps = {
  children: ReactNode;
};

const Wlt_Cutoff_Homepage_Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isSidebarHidden, setIsSidebarHidden] = useState(
    window.innerWidth <= 480
  );


  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 480) {
        setIsSidebarHidden(true);
        setSidebarCollapsed(false);
      } else if (window.innerWidth <= 768) {
        setSidebarCollapsed(true);
        setIsSidebarHidden(false);
      } else {
        setSidebarCollapsed(false);
        setIsSidebarHidden(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`app-wrapper ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}
    >
      <Sidebar isCollapsed={sidebarCollapsed} isHidden={isSidebarHidden} />
      <nav className="navbar">
        <Navbar toggleSidebar={toggleSidebar} />
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Wlt_Cutoff_Homepage_Layout;
