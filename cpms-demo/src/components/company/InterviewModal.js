import { X } from "lucide-react";

function InterviewModal({ interview, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 p-4 backdrop-blur-sm sm:p-6">
      <div className="mx-auto flex min-h-full max-w-2xl items-center justify-center py-4">
        <div className="w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800">Interview Details</h2>
              <p className="mt-1 text-sm text-slate-500">Review the selected interview information.</p>
            </div>
            <button onClick={onClose} className="rounded-full p-2 transition hover:bg-slate-100">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4 p-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Date</p>
              <p className="mt-2 font-semibold text-slate-700">{interview.interviewDate || "TBD"}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Time</p>
              <p className="mt-2 font-semibold text-slate-700">{interview.interviewTime || "TBD"}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Venue</p>
              <p className="mt-2 font-semibold text-slate-700">{interview.venue || "TBD"}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Remark</p>
              <p className="mt-2 font-semibold text-slate-700">{interview.remark || "No remarks"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewModal;
