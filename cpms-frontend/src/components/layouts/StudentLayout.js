import { Outlet } from "react-router-dom";
import { useState } from "react";

import Navbar from "../pages/Navbar";
import Sidebar from "../pages/Sidebar";

function StudentLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };

    return (

        <div className="h-screen bg-slate-100 overflow-hidden">

            <Navbar toggleSidebar={toggleSidebar} />

            <div className="flex pt-16 h-full">

                <Sidebar isOpen={sidebarOpen} />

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

export default StudentLayout;