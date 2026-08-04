import {
    Users,
    Building2,
    BriefcaseBusiness,
    Trophy,
    UserPlus,
    Building,
    FilePlus,
    FileText,
} from "lucide-react";

export const dashboardCards = [
    {
        title: "Students",
        value: "1,250",
        subtitle: "+18 this week",
        color: "blue",
        icon: Users,
    },
    {
        title: "Companies",
        value: "65",
        subtitle: "+3 this month",
        color: "green",
        icon: Building2,
    },
    {
        title: "Placement Drives",
        value: "18",
        subtitle: "4 Upcoming",
        color: "orange",
        icon: BriefcaseBusiness,
    },
    {
        title: "Placed Students",
        value: "456",
        subtitle: "36% Placement Rate",
        color: "purple",
        icon: Trophy,
    },
];

export const quickActions = [
    {
        title: "Add Student",
        icon: UserPlus,
    },
    {
        title: "Add Company",
        icon: Building,
    },
    {
        title: "Create Drive",
        icon: FilePlus,
    },
    {
        title: "Generate Report",
        icon: FileText,
    },
];

export const recentDrives = [
    {
        company: "Google",
        role: "Software Engineer Intern",
        date: "25 Aug 2026",
    },
    {
        company: "Microsoft",
        role: "Associate Engineer",
        date: "28 Aug 2026",
    },
    {
        company: "Amazon",
        role: "SDE I",
        date: "30 Aug 2026",
    },
];

export const topCompanies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
];

export const activities = [
    "Rahul Patel got placed at Microsoft.",
    "Google created a new placement drive.",
    "New student registered.",
    "Placement Officer updated company details.",
];