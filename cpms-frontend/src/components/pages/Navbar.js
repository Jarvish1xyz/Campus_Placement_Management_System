import { LetterAvatar } from "../../components/common";

import {
  Menu,
  Bell,
  Search,
  GraduationCap,
} from "lucide-react";

function Navbar({ toggleSidebar }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 shadow-sm z-50">

      <div className="flex items-center justify-between h-full px-6">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-slate-100 transition"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-2">

            <GraduationCap
              className="text-blue-600"
              size={30}
            />

            <div>

              <h1 className="font-bold text-lg text-slate-800">
                CPMS
              </h1>

              <p className="text-xs text-slate-500">
                Campus Placement Management
              </p>

            </div>

          </div>

        </div>

        {/* Center Section */}

        <div className="hidden md:flex">

          <div className="relative">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="
                  w-80
                  pl-10
                  pr-4
                  py-2
                  rounded-xl
                  border
                  border-slate-300
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  transition
                "
            />

          </div>

        </div>

        {/* Right Section */}

        <div className="flex items-center gap-5">

          <button
            className="
              relative
              p-2
              rounded-lg
              hover:bg-slate-100
              transition
            "
          >

            <Bell size={21} />

            <span
              className="
                absolute
                top-1
                right-1
                w-2
                h-2
                rounded-full
                bg-red-500
              "
            />

          </button>

          <div
            className="
              flex
              items-center
              gap-3
              cursor-pointer
            "
          >

            <LetterAvatar
              name={"A"}
              size={35}
              textSize="text-xl"
            />

            <div className="hidden lg:block">

              <h3 className="font-semibold text-sm">
                Milan Sinha
              </h3>

              <p className="text-xs text-slate-500">
                Administrator
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;