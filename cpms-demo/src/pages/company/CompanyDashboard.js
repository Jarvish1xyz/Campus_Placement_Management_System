import React, { useEffect, useState } from "react";
import { Building2, BriefcaseBusiness, Users, GraduationCap } from "lucide-react";
import { useNotice } from "../../NoticeContext";

function CompanyDashboard() {
  const [interviews, setInterviews] = useState([]);
  const { triggerNotice } = useNotice();

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("companyInterviews") || "[]");
      setInterviews(stored);
    } catch {
      triggerNotice("Failed to load company dashboard data", "error");
    }
  }, [triggerNotice]);

  const stats = [
    { label: "Connected University", value: "ABC University", icon: <GraduationCap size={20} />, color: "text-blue-600", light: "bg-blue-50" },
    { label: "Placement Drives", value: 3, icon: <BriefcaseBusiness size={20} />, color: "text-emerald-600", light: "bg-emerald-50" },
    { label: "Students Hired", value: 12, icon: <Users size={20} />, color: "text-amber-600", light: "bg-amber-50" },
    { label: "Interviews", value: interviews.length, icon: <Building2 size={20} />, color: "text-cyan-600", light: "bg-cyan-50" },
  ];

  return (
    <div className="w-full space-y-8 px-2 pb-12">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Company Dashboard</h1>
        <p className="text-slate-500">Monitor your placement activity and upcoming interviews in one place.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div key={index} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`inline-flex rounded-xl p-3 ${item.light} ${item.color}`}>{item.icon}</div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">{item.label}</p>
            <h2 className="text-3xl font-black text-slate-800">{item.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CompanyDashboard;
