import React, { useState } from "react";
import {
  BriefcaseBusiness,
  Plus,
  Trash2,
  ChevronLeft,
  CalendarDays,
  IndianRupee,
  FileText,
  GraduationCap
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AddPlacementDriveModal from "./AddPlacementDriveModal";
import PlacementDriveModal from "./PlacementDriveModal";

function PlacementDrive({ drives = [], onAdd, onDelete, company=[], onUpdate }) {
  const navigate = useNavigate();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);

  const openDrive = (drive) => {
    setSelectedDrive(drive);
    setIsDriveModalOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "bg-emerald-100 text-emerald-700";
      case "Closed":
        return "bg-rose-100 text-rose-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <button
        onClick={() => navigate(-1)}
        className="group mb-8 flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600"
      >
        <ChevronLeft size={18} className="transition group-hover:-translate-x-1" />
        Go Back
      </button>

      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
              <BriefcaseBusiness className="text-blue-600" size={32} />
              Placement Drives
            </h1>
            <p className="mt-2 font-medium text-slate-500">
              Manage upcoming placement drives and eligibility rules.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95"
          >
            <Plus size={20} />
            Add Drive
          </button>
        </div>

        {drives.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white py-24 text-center">
            <BriefcaseBusiness size={60} className="mx-auto mb-5 text-slate-300" />
            <h2 className="text-2xl font-black text-slate-700">No Placement Drives Found</h2>
            <p className="mt-2 text-slate-400">Add your first placement drive to begin.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {drives.map((drive) => (
              <div
                key={drive.id}
                onClick={() => openDrive(drive)}
                className="cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <BriefcaseBusiness size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-black text-slate-800">{drive.jobRole}</h2>
                      <p className="text-sm text-slate-400">{drive.description?.slice(0, 40) || "No description"}</p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(drive.id);
                    }}
                    className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                    <IndianRupee size={18} className="text-blue-600" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Salary</p>
                      <p className="font-bold text-slate-700">₹{drive.startingPrice} - ₹{drive.endingPrice}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs uppercase tracking-wider text-slate-400">Min CGPA</p>
                      <h3 className="text-xl font-black text-slate-700">{drive.minimumCGPA}</h3>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs uppercase tracking-wider text-slate-400">Backlog</p>
                      <h3 className="text-xl font-black text-slate-700">{drive.currentBacklog}</h3>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-amber-500" />
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(drive.status)}`}>
                      {drive.status || "Upcoming"}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">View Details →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <AddPlacementDriveModal
          onClose={() => setIsAddModalOpen(false)}
          company={company}
          onAdd={(data) => {
            onAdd(data);
            setIsAddModalOpen(false);
          }}
        />
      )}

      {isDriveModalOpen && (
        <PlacementDriveModal
          drive={selectedDrive}
          onClose={() => setIsDriveModalOpen(false)}
          onUpdate={onUpdate}
        />
      )}
    </div>
  );
}

export default PlacementDrive;
