import React, { useState } from "react";
import { Building2, Plus, ChevronLeft, CalendarDays, BriefcaseBusiness, MessageSquareText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AddInterviewModal from "./AddInterviewModal";

function Company({ interviews = [], onAdd }) {
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <button onClick={() => navigate(-1)} className="group mb-8 flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600">
        <ChevronLeft size={18} className="transition group-hover:-translate-x-1" />
        Go Back
      </button>

      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
              <Building2 className="text-blue-600" size={32} />
              Company Dashboard
            </h1>
            <p className="mt-2 font-medium text-slate-500">Create placement drives and add interviews for candidates.</p>
          </div>

          <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95">
            <Plus size={20} />
            Add Interview
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <BriefcaseBusiness size={20} className="text-blue-600" />
              <h2 className="text-xl font-black text-slate-800">Placement Drives</h2>
            </div>
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-400">
              Use the placement drive section to create and manage drives for your company.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <MessageSquareText size={20} className="text-blue-600" />
              <h2 className="text-xl font-black text-slate-800">Interviews</h2>
            </div>

            {interviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-400">No interviews scheduled yet.</div>
            ) : (
              interviews.map((interview, index) => (
                <div key={index} className="mb-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-black text-slate-800">{interview.venue || "Interview"}</p>
                      <p className="text-sm text-slate-500">{interview.interviewDate} · {interview.interviewTime}</p>
                    </div>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">Scheduled</span>
                  </div>
                  {interview.remark && <p className="mt-3 text-sm text-slate-500">{interview.remark}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {isAddModalOpen && (
        <AddInterviewModal onClose={() => setIsAddModalOpen(false)} onAdd={(data) => { onAdd(data); setIsAddModalOpen(false); }} />
      )}
    </div>
  );
}

export default Company;
