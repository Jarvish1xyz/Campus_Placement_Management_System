import React, { useEffect, useState } from "react";
import {
  X,
  BriefcaseBusiness,
  IndianRupee,
  FileText,
  CalendarDays,
  GraduationCap,
  CircleAlert,
  Pencil,
  Save,
} from "lucide-react";

import API from "../../api";
import { useNotice } from "../../NoticeContext";

function PlacementDriveModal({ drive, onClose, onUpdate }) {
  const { triggerNotice, triggerConfirm } = useNotice();

  const [isEdit, setIsEdit] = useState(false);
  const [form, setForm] = useState({
    jobRole: "",
    description: "",
    startingPrice: "",
    endingPrice: "",
    driveDate: "",
    registrationDeadline: "",
    minimumCGPA: "",
    currentBacklog: "",
  });

  useEffect(() => {
    if (drive) {
      setForm({
        jobRole: drive.jobRole || "",
        description: drive.description || "",
        startingPrice: drive.startingPrice ?? drive.startingPackage ?? "",
        endingPrice: drive.endingPrice ?? drive.endingPackage ?? "",
        driveDate: drive.driveDate || "",
        registrationDeadline: drive.registrationDeadline || "",
        minimumCGPA: drive.minimumCGPA ?? "",
        currentBacklog: drive.currentBacklog ?? "",
      });
    }
  }, [drive]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdate = () => {
    triggerConfirm(
      "Update placement drive details?",
      async () => {
        try {
          const payload = {
            ...form,
            companyId: drive.companyId ?? drive.company?.id ?? drive.company?.CompanyId,
          };

          await API.patch(`/api/PlacementDrive/${drive.id}`, payload);

          if (onUpdate) {
            await onUpdate(drive.id, payload);
          }

          setIsEdit(false);
          triggerNotice("Placement drive updated.", "success");
        } catch {
          triggerNotice("Update failed.", "error");
        }
      },
      "primary"
    );
  };

  if (!drive) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:p-6">
      <div className="mx-auto flex min-h-full max-w-3xl items-center justify-center py-4">
        <div className="flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 p-8">
            <div>
              <h2 className="flex items-center gap-3 text-2xl font-black text-slate-800">
                <BriefcaseBusiness className="text-blue-600" />
                {isEdit ? "Edit Placement Drive" : drive.jobRole}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {isEdit ? "Update the placement drive details below." : "Placement drive details"}
              </p>
            </div>

            <div className="flex gap-3">
              {!isEdit ? (
                <button
                  onClick={() => setIsEdit(true)}
                  className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-bold text-slate-800 shadow-sm ring-1 ring-slate-200"
                >
                  <Pencil size={18} />
                  Edit
                </button>
              ) : (
                <button
                  onClick={handleUpdate}
                  className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 font-bold text-white"
                >
                  <Save size={18} />
                  Save
                </button>
              )}

              <button onClick={onClose} className="rounded-2xl bg-slate-100 p-3 transition hover:bg-slate-200">
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            {isEdit ? (
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                    Job Role
                  </label>
                  <input
                    value={form.jobRole}
                    onChange={(e) => handleChange("jobRole", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    rows="4"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Starting Salary
                    </label>
                    <div className="relative">
                      <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="number"
                        value={form.startingPrice}
                        onChange={(e) => handleChange("startingPrice", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Ending Salary
                    </label>
                    <div className="relative">
                      <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="number"
                        value={form.endingPrice}
                        onChange={(e) => handleChange("endingPrice", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Drive Date
                    </label>
                    <div className="relative">
                      <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="date"
                        value={form.driveDate}
                        onChange={(e) => handleChange("driveDate", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Registration Deadline
                    </label>
                    <div className="relative">
                      <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="date"
                        value={form.registrationDeadline}
                        onChange={(e) => handleChange("registrationDeadline", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Minimum CGPA
                    </label>
                    <div className="relative">
                      <GraduationCap size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="number"
                        step="0.01"
                        value={form.minimumCGPA}
                        onChange={(e) => handleChange("minimumCGPA", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                      Current Backlog
                    </label>
                    <div className="relative">
                      <CircleAlert size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="number"
                        value={form.currentBacklog}
                        onChange={(e) => handleChange("currentBacklog", e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-400">Description</p>
                  <p className="mt-2 font-semibold text-slate-700">{drive.description || "No description provided."}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <IndianRupee size={18} />
                      <p className="text-xs uppercase tracking-wider">Salary Range</p>
                    </div>
                    <p className="mt-2 font-black text-slate-800">₹{drive.startingPrice} - ₹{drive.endingPrice}</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <CalendarDays size={18} />
                      <p className="text-xs uppercase tracking-wider">Drive Date</p>
                    </div>
                    <p className="mt-2 font-black text-slate-800">{drive.driveDate || "Not scheduled"}</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <CalendarDays size={18} />
                      <p className="text-xs uppercase tracking-wider">Registration Deadline</p>
                    </div>
                    <p className="mt-2 font-black text-slate-800">{drive.registrationDeadline || "Not set"}</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-blue-600">
                      <GraduationCap size={18} />
                      <p className="text-xs uppercase tracking-wider">Minimum CGPA</p>
                    </div>
                    <p className="mt-2 font-black text-slate-800">{drive.minimumCGPA || "N/A"}</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <CircleAlert size={18} />
                    <p className="text-xs uppercase tracking-wider">Current Backlog</p>
                  </div>
                  <p className="mt-2 font-black text-slate-800">{drive.currentBacklog || "0"}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlacementDriveModal;
