import { NavLink } from "react-router-dom";
import { adminSidebar, bottomMenu } from "../../data/sidebarConfig";
import studentSidebar from "../../data/sidebarConfig";

function Sidebar({ isOpen }) {

  const user = JSON.parse(localStorage.getItem("cpms_user"));

  const menu =
    user?.role === "student"
      ? studentSidebar
      : adminSidebar;

  return (
    <aside
      className={`
        fixed
        top-16
        left-0
        h-[calc(100vh-64px)]
        bg-white
        border-r
        border-slate-200
        shadow-sm
        flex
        flex-col
        justify-between
        transition-all
        duration-300
        ${isOpen ? "w-[230px]" : "w-[72px]"}
      `}
    >
      {/* Top Menu */}
      <nav className="p-3 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `
                  flex
                  items-center
                  gap-3
                  px-3
                  py-3
                  rounded-xl
                  transition-all
                  duration-200
                  ${isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100"
                }
                `
              }
            >
              <Icon size={20} />

              {isOpen && (
                <span className="text-sm font-medium whitespace-nowrap">
                  {item.title}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="p-3 border-t border-slate-200">
        {bottomMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className="
                flex
                items-center
                gap-3
                px-3
                py-3
                rounded-xl
                text-red-500
                hover:bg-red-50
                transition-all
                duration-200
              "
            >
              <Icon size={20} />

              {isOpen && (
                <span className="text-sm font-medium">
                  {item.title}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;