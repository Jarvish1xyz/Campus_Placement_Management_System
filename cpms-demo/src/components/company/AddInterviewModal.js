import { useState } from "react";
import { X, Save, CalendarDays, Clock3, MapPin, MessageSquareText } from "lucide-react";

function AddInterviewModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    interviewDate: "",
    interviewTime: "",
    venue: "",
    remark: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    onAdd(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 p-4 backdrop-blur-sm sm:p-6">
      <div className="mx-auto flex min-h-full max-w-2xl items-center justify-center py-4">
        <div className="w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800">Add Interview</h2>
              <p className="mt-1 text-sm text-slate-500">Schedule an interview for your candidates.</p>
            </div>
            <button onClick={onClose} className="rounded-full p-2 transition hover:bg-slate-100">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-5 p-6">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Interview Date</label>
              <div className="relative">
                <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="date" value={form.interviewDate} onChange={(e) => handleChange("interviewDate", e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Interview Time</label>
              <div className="relative">
                <Clock3 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="time" value={form.interviewTime} onChange={(e) => handleChange("interviewTime", e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Venue</label>
              <div className="relative">
                <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={form.venue} onChange={(e) => handleChange("venue", e.target.value)} placeholder="Conference Hall" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Remark</label>
              <div className="relative">
                <MessageSquareText size={18} className="absolute left-4 top-4 text-slate-400" />
                <textarea value={form.remark} onChange={(e) => handleChange("remark", e.target.value)} rows="4" placeholder="Add remarks for the interview" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500" />
              </div>
            </div>
          </div>

          <div className="flex gap-4 border-t border-slate-100 bg-slate-50 p-6">
            <button type="button" onClick={onClose} className="flex-1 rounded-2xl py-3 font-bold text-slate-500 transition hover:bg-slate-200">Cancel</button>
            <button type="button" onClick={handleSubmit} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 active:scale-95">
              <Save size={18} />
              Save Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddInterviewModal;
