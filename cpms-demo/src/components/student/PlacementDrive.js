import React from "react";
import { BriefcaseBusiness, CalendarDays, ArrowRight } from "lucide-react";

function PlacementDrive({ drives = [] }) {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
            <BriefcaseBusiness className="text-blue-600" size={32} />
            Placement Drives
          </h1>
          <p className="mt-2 font-medium text-slate-500">View upcoming and currently active drives shared by the university.</p>
        </div>

        {drives.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            No placement drives available yet.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {drives.map((drive) => (
              <div key={drive.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <BriefcaseBusiness size={20} />
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">{drive.status || "Upcoming"}</span>
                </div>

                <h2 className="mt-5 text-lg font-black text-slate-800">{drive.jobRole || drive.title || drive.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{drive.description || "New placement opportunity"}</p>

                <div className="mt-5 space-y-3 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-blue-600" />
                    <span>{drive.driveDate || "Date to be announced"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight size={16} className="text-blue-600" />
                    <span>{drive.companyName || "Company"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PlacementDrive;
