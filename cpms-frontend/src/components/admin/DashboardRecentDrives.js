import { CalendarDays, Building2 } from "lucide-react";
import { recentDrives } from "../../data/dashboard";

function DashboardRecentDrives() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Placement Drives
        </h2>

        <button className="text-sm text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentDrives.map((drive, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-2 mb-2">
              <Building2
                size={18}
                className="text-blue-600"
              />

              <h3 className="font-semibold">
                {drive.company}
              </h3>
            </div>

            <p className="text-sm text-slate-600">
              {drive.role}
            </p>

            <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
              <CalendarDays size={14} />
              {drive.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardRecentDrives;