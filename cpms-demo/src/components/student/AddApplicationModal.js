import { useState } from "react";
import { X, Save, CalendarDays, BriefcaseBusiness } from "lucide-react";

function AddApplicationModal({ onClose, onAdd, drives = [] }) {
  const [form, setForm] = useState({
    applicationDate: "",
    placementDriveId: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.placementDriveId) {
      return;
    }

    onAdd({
      ...form,
      applicationDate: form.applicationDate || new Date().toISOString().slice(0, 10),
      status: "Applied",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 p-4 backdrop-blur-sm sm:p-6">
      <div className="mx-auto flex min-h-full max-w-2xl items-center justify-center py-4">
        <div className="w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800">Add Application</h2>
              <p className="mt-1 text-sm text-slate-500">Register a new application for a placement drive.</p>
            </div>
            <button onClick={onClose} className="rounded-full p-2 transition hover:bg-slate-100">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-5 p-6">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Placement Drive</label>
              <div className="relative">
                <BriefcaseBusiness size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <select
                  value={form.placementDriveId}
                  onChange={(e) => handleChange("placementDriveId", e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                >
                  <option value="">Select a drive</option>
                  {drives.map((drive) => (
                    <option key={drive.id} value={drive.id}>
                      {drive.jobRole || drive.title || drive.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Application Date</label>
              <div className="relative">
                <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={form.applicationDate}
                  onChange={(e) => handleChange("applicationDate", e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4 border-t border-slate-100 bg-slate-50 p-6">
            <button type="button" onClick={onClose} className="flex-1 rounded-2xl py-3 font-bold text-slate-500 transition hover:bg-slate-200">
              Cancel
            </button>
            <button type="button" onClick={handleSubmit} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 active:scale-95">
              <Save size={18} />
              Save Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddApplicationModal;
