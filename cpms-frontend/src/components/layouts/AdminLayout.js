import { Outlet } from "react-router-dom";
import { useState } from "react";

import Navbar from "../pages/Navbar";
import Sidebar from "../pages/Sidebar";

function AdminLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };

    return (
        <div className="h-screen bg-slate-100 overflow-hidden">

            {/* Navbar */}
            <Navbar toggleSidebar={toggleSidebar} />

            {/* Main Layout */}
            <div className="flex pt-16 h-full">

                {/* Sidebar */}

                <Sidebar isOpen={sidebarOpen} />

                {/* Main Content */}

                <main
                    className={`
                        flex-1
                        overflow-y-auto
                        transition-all
                        duration-300
                        p-6
                        ${sidebarOpen ? "ml-[230px]" : "ml-[72px]"}
                    `}
                >
                    <Outlet />
                </main>

            </div>

        </div>
    );

}

export default AdminLayout;