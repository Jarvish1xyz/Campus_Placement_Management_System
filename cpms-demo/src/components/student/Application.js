import React from "react";
import { FileText, Plus, CalendarDays } from "lucide-react";

function Application({ applications = [], onAdd }) {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
              <FileText className="text-blue-600" size={32} />
              Applications
            </h1>
            <p className="mt-2 font-medium text-slate-500">Track the placement drives you have applied to.</p>
          </div>

          <button onClick={onAdd} className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95">
            <Plus size={20} />
            Apply Application
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            You have not applied to any placement drive yet.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {applications.map((application) => (
              <div key={application.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-800">{application.placementDriveName || `Drive ${application.placementDriveId}`}</h2>
                    <p className="text-sm text-slate-500">{application.status || "Applied"}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} className="text-blue-600" />
                  <span>{application.applicationDate || "Date pending"}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Application;
