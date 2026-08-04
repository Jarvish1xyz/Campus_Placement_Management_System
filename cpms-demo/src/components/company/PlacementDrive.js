import React, { useState } from "react";
import { BriefcaseBusiness, CalendarDays, Building2, Plus } from "lucide-react";
import AddPlacementDriveModal from "../admin/AddPlacementDriveModal";
import PlacementDriveModal from "./PlacementDriveModal";

function PlacementDrive({ drives = [], onAdd }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
              <BriefcaseBusiness className="text-blue-600" size={32} />
              Placement Drives
            </h1>
            <p className="mt-2 font-medium text-slate-500">Create and review placement drives for your company.</p>
          </div>

          <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95">
            <Plus size={20} />
            Add Drive
          </button>
        </div>

        {drives.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            No placement drives created yet.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {drives.map((drive) => (
              <button key={drive.id} type="button" onClick={() => setSelectedDrive(drive)} className="rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <BriefcaseBusiness size={20} />
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">{drive.status || "Upcoming"}</span>
                </div>

                <h2 className="mt-5 text-lg font-black text-slate-800">{drive.jobRole || drive.title || drive.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{drive.description || "Placement opportunity"}</p>

                <div className="mt-5 space-y-3 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-blue-600" />
                    <span>{drive.companyName || "Company"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-blue-600" />
                    <span>{drive.driveDate || "Date pending"}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <AddPlacementDriveModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(form) => {
            if (onAdd) onAdd(form);
            setIsAddModalOpen(false);
          }}
        />
      )}

      {selectedDrive && (
        <PlacementDriveModal drive={selectedDrive} onClose={() => setSelectedDrive(null)} />
      )}
    </div>
  );
}

export default PlacementDrive;
