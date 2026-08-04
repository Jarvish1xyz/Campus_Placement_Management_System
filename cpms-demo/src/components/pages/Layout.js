// Layout.js
import { Outlet } from "react-router-dom";
// import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
// import "./Layout.css";
import { useState } from "react";

function Layout({ onLogout }) {
  console.count("Layout Render");
  const [isside, setIsside] = useState(false);
  const change = () => setIsside(!isside);

  const isMobile = window.innerWidth <= 500;

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans">
      <Navbar onLineClick={change} />

      <div className="flex flex-1 overflow-hidden mt-11 relative">
        {!isMobile && (
          <div
            className={`transition-all duration-300 border-r border-slate-200 bg-white ${isside ? "w-60" : "w-16"
              }`}
          >
            <Sidebar isCollapsed={!isside} isClicked={()=>{}} onLogout={onLogout} />
          </div>
        )}

        {(isMobile && isside) && (
          <>
            <div className="fixed top-11 left-0 h-[calc(100vh-44px)] w-60 bg-white border-r border-slate-200 z-50 shadow-lg">
              <Sidebar isCollapsed={!isside} isClicked={change} onLogout={onLogout} />
            </div>
          </>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
