import React, { useCallback, useEffect, useState } from "react";
import { GraduationCap, BriefcaseBusiness, FileText, CalendarDays } from "lucide-react";
import API from "../../api";
import { useNotice } from "../../NoticeContext";

function StudentDashboard() {
  const [drives, setDrives] = useState([]);
  const [applications, setApplications] = useState([]);
  const { triggerNotice } = useNotice();

  const fetchData = useCallback(async () => {
    try {
      const [driveRes, applicationRes] = await Promise.all([
        API.get("/api/PlacementDrive"),
        API.get("/api/Application"),
      ]);
      setDrives(Array.isArray(driveRes.data) ? driveRes.data : []);
      setApplications(Array.isArray(applicationRes.data) ? applicationRes.data : []);
    } catch {
      triggerNotice("Failed to fetch student dashboard data", "error");
    }
  }, [triggerNotice]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const stats = [
    { label: "Upcoming Drives", value: drives.length, icon: <BriefcaseBusiness size={20} />, color: "text-blue-600", light: "bg-blue-50" },
    { label: "Applications", value: applications.length, icon: <FileText size={20} />, color: "text-emerald-600", light: "bg-emerald-50" },
  ];

  return (
    <div className="w-full space-y-8 px-2 pb-12">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Student Dashboard</h1>
        <p className="text-slate-500">Stay updated with the latest placement opportunities and your application status.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map((item, index) => (
          <div key={index} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`inline-flex rounded-xl p-3 ${item.light} ${item.color}`}>{item.icon}</div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">{item.label}</p>
            <h2 className="text-3xl font-black text-slate-800">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays size={18} className="text-blue-600" />
          <h3 className="font-bold text-slate-800">Next Placement Opportunity</h3>
        </div>
        {drives.length === 0 ? (
          <p className="text-sm text-slate-500">No placement drives available at the moment.</p>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-black text-slate-800">{drives[0].jobRole || drives[0].title || drives[0].name}</p>
                <p className="text-sm text-slate-500">{drives[0].description || "Upcoming placement drive"}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">{drives[0].status || "Upcoming"}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
