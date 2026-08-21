import { useNavigate, useLocation } from "react-router-dom";
import { User, Building2, UserRound, GraduationCap, House, CircleUserRound, BriefcaseBusiness, CalendarDays } from 'lucide-react';

function Sidebar({ isCollapsed, isClicked, onLogout }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    onLogout();
    navigate("/");
  };

  const roleMenus = {
    admin: [
      { link: "/students", icon: <User size={20} />, name: "Students" },
      { link: "/companies", icon: <Building2 size={20} />, name: "Companies" },
    ],
    student: [
      { link: "/placement-drive", icon: <BriefcaseBusiness size={20} />, name: "Placement Drives" },
      { link: "/applications", icon: <UserRound size={20} />, name: "Applications" },
    ],
    company: [
      { link: "/company-placement-drive", icon: <BriefcaseBusiness size={20} />, name: "Placement Drives" },
      { link: "/company-interview", icon: <CalendarDays size={20} />, name: "Interviews" },
    ],
  };

  const icons = roleMenus[user.roleName] || [];

  const handelNavigate = () =>  {
    if(user.roleName === "admin") navigate("/admin/profile");
    else if(user.roleName === "company") navigate("/company/profile");
    else if(user.roleName === "student") navigate("/student/profile");
    isClicked();
  }
  
  const checkPath = () => {
    if(user.roleName === "admin" && pathname === "/admin/profile") return true;
    else if(user.roleName === "company" && pathname === "/company/profile") return true;
    else if(user.roleName === "student" && pathname === "/student/profile") return true;
    return false;
  }

  return (
    <div className="h-full flex flex-col py-6 bg-white transition-all duration-300">
      {/* 🚀 MAIN MENU */}
      <div className="px-3 space-y-2 flex-1">
        {/* Home Button */}
        <button
          onClick={() => {
            navigate('/');
            isClicked();
          }}
          className={`cursor-pointer flex items-center rounded-xl transition-all duration-200 group w-full py-3
            ${isCollapsed ? "justify-center px-0" : "gap-6 px-4"} 
            ${pathname === '/' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"}`}
        >
          {<House size={20} />}
          {!isCollapsed && (
            <span className="text-sm font-bold tracking-tight">Dashboard</span>
          )}
        </button>
        {icons.map((state, i) => (
          <button
            key={i}
            onClick={() => {
              navigate(state.link);
              isClicked();
            }}
            className={`cursor-pointer flex items-center rounded-xl transition-all duration-200 group w-full py-3
              ${isCollapsed ? "justify-center px-0" : "gap-6 px-4"} 
            ${pathname === state.link ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"}`}
          >
            {state.icon}
            {!isCollapsed && (
              <span className="text-sm font-bold tracking-tight">{state.name}</span>
            )}
          </button>
        ))}
        <button
          onClick={() => handelNavigate()}
          className={`cursor-pointer flex items-center rounded-xl transition-all duration-200 group w-full py-3
          ${isCollapsed ? "justify-center px-0" : "gap-6 px-4"} 
          ${checkPath() ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"}`}
        >
          {<CircleUserRound size={20} />}
          {!isCollapsed && (
            <span className="text-sm font-bold tracking-tight">Profile</span>
          )}
        </button>
      </div>

      {/* 🚪 LOGOUT SECTION */}
      <div className="mt-auto px-3 pt-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className={`cursor-pointer flex items-center w-full py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200
            ${isCollapsed ? "justify-center px-0" : "gap-6 px-4"}`}
        >
          <svg
            className="w-5 h-5 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7"
            />
          </svg>
          {!isCollapsed && (
            <span className="text-xs font-black uppercase tracking-widest">
              Logout
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
