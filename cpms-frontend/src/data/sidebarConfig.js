import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  UserCog,
  User,
  LogOut,
} from "lucide-react";

export const adminSidebar = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Students",
    path: "/admin/students",
    icon: Users,
  },
  {
    title: "Companies",
    path: "/admin/companies",
    icon: Building2,
  },
  {
    title: "Profile",
    path: "/admin/profile",
    icon: User,
  },
];

export const bottomMenu = [
  {
    title: "Logout",
    path: "/login",
    icon: LogOut,
  },
];


const studentSidebar = [

    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/student/dashboard"
    },

    {
        title: "Profile",
        icon: User,
        path: "/student/profile"
    },

];

export default studentSidebar;