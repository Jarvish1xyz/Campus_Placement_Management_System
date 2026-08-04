import { useEffect, useState } from "react";
import Loading from "../components/pages/Loading";
import {
    GraduationCap,
    Building2,
    BriefcaseBusiness,
    FileText,
    CalendarDays,
    CircleCheckBig,
    Clock,
    TriangleAlert
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    // Temporary Static Data
    const count = {
        university: "ABC University",
        students: 1254,
        companies: 38,
        drives: 12,
        applications: 542,
        offers: 126,
        interviews: 48
    };

    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, []);

    if (loading) return <Loading />;

    const stats = [
        {
            label: "Students",
            value: count.students,
            icon: <GraduationCap size={20} />,
            color: "text-blue-600",
            light: "bg-blue-50"
        },
        {
            label: "Companies",
            value: count.companies,
            icon: <Building2 size={20} />,
            color: "text-emerald-600",
            light: "bg-emerald-50"
        },
        {
            label: "Placement Drives",
            value: count.drives,
            icon: <BriefcaseBusiness size={20} />,
            color: "text-amber-600",
            light: "bg-amber-50"
        },
        {
            label: "Applications",
            value: count.applications,
            icon: <FileText size={20} />,
            color: "text-cyan-600",
            light: "bg-cyan-50"
        }
    ];

    return (
        <div className="w-full px-8 pb-12 space-y-8">

            {/* Header */}

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">
                        Dashboard
                    </h1>

                    <p className="text-slate-500">
                        Welcome to <span className="font-semibold text-blue-600">{count.university}</span> Placement Portal.
                    </p>
                </div>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex justify-between">
                            <div className={`p-3 rounded-xl ${item.light} ${item.color}`}>
                                {item.icon}
                            </div>
                        </div>

                        <div className="mt-5">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {item.label}
                            </p>

                            <h2 className="text-3xl font-black text-slate-800">
                                {item.value}
                            </h2>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">

                {/* Left */}

                <div className="lg:col-span-2 space-y-6">

                    {/* Recent Activity */}

                    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">

                        <div className="flex justify-between items-center border-b border-slate-100 p-6">
                            <h3 className="flex items-center gap-2 font-bold">
                                <Clock size={18} className="text-blue-600" />
                                Recent Activities
                            </h3>

                            <button className="text-sm text-blue-600 font-semibold hover:underline">
                                View All
                            </button>
                        </div>

                        <div className="divide-y">

                            {[
                                {
                                    text: "TCS Placement Drive scheduled.",
                                    time: "10 mins ago",
                                    color: "bg-blue-500"
                                },
                                {
                                    text: "12 students applied for Infosys.",
                                    time: "35 mins ago",
                                    color: "bg-green-500"
                                },
                                {
                                    text: "Capgemini updated eligibility criteria.",
                                    time: "2 hours ago",
                                    color: "bg-amber-500"
                                },
                                {
                                    text: "New company registered.",
                                    time: "Yesterday",
                                    color: "bg-purple-500"
                                }
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between items-center p-4 hover:bg-slate-50"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`h-2 w-2 rounded-full ${item.color}`} />
                                        <span className="text-sm text-slate-600">
                                            {item.text}
                                        </span>
                                    </div>

                                    <span className="text-xs text-slate-400">
                                        {item.time}
                                    </span>
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Quick Actions */}

                    <div className="grid grid-cols-2 gap-4">

                        <div
                            onClick={() => navigate("/companies")}
                            className="cursor-pointer rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-5 text-white hover:scale-[1.02] transition"
                        >
                            <Building2 className="mb-3 opacity-60" />

                            <h4 className="font-bold">
                                Manage Companies
                            </h4>

                            <p className="text-xs opacity-70">
                                Add and manage recruiters.
                            </p>
                        </div>

                        <div
                            onClick={() => navigate("/placement-drives")}
                            className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
                        >
                            <CalendarDays className="mb-3 text-blue-600" />

                            <h4 className="font-bold text-slate-800">
                                Placement Drives
                            </h4>

                            <p className="text-xs text-slate-400">
                                Schedule upcoming drives.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Right */}

                <div className="space-y-6">

                    <div className="relative overflow-hidden rounded-2xl bg-blue-600 p-6 text-white">

                        <h3 className="text-lg font-bold">
                            Placement Progress
                        </h3>

                        <div className="mt-6 space-y-5">

                            <div>
                                <div className="mb-1 flex justify-between text-xs">
                                    <span>Placement Rate</span>
                                    <span>72%</span>
                                </div>

                                <div className="h-2 rounded-full bg-blue-300/30">
                                    <div className="h-2 w-[72%] rounded-full bg-white"></div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                                <CircleCheckBig size={18} />

                                <div>
                                    <p className="text-sm font-bold">
                                        {count.offers} Offers Released
                                    </p>

                                    <p className="text-xs opacity-70">
                                        Students selected this season.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                                <TriangleAlert size={18} />

                                <div>
                                    <p className="text-sm font-bold">
                                        {count.interviews} Interviews Pending
                                    </p>

                                    <p className="text-xs opacity-70">
                                        Upcoming interview schedules.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;