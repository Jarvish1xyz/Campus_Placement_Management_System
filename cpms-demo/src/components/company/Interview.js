import React, { useState } from "react";
import { MessageSquareText, CalendarDays, Clock3, MapPin, Plus } from "lucide-react";
import AddInterviewModal from "./AddInterviewModal";
import InterviewModal from "./InterviewModal";

function Interview({ interviews = [], onAdd }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
              <MessageSquareText className="text-blue-600" size={32} />
              Interviews
            </h1>
            <p className="mt-2 font-medium text-slate-500">Schedule and review company interviews.</p>
          </div>

          <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95">
            <Plus size={20} />
            Add Interview
          </button>
        </div>

        {interviews.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            No interviews scheduled yet.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {interviews.map((interview, index) => (
              <button key={index} type="button" onClick={() => setSelectedInterview(interview)} className="rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <MessageSquareText size={20} />
                  </div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">Scheduled</span>
                </div>

                <h2 className="mt-5 text-lg font-black text-slate-800">Interview #{index + 1}</h2>
                <p className="mt-2 text-sm text-slate-500">{interview.remark || "Interview details available"}</p>

                <div className="mt-5 space-y-3 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-blue-600" />
                    <span>{interview.interviewDate || "Date pending"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock3 size={16} className="text-blue-600" />
                    <span>{interview.interviewTime || "Time pending"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600" />
                    <span>{interview.venue || "Venue pending"}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <AddInterviewModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(form) => {
            if (onAdd) onAdd(form);
            setIsAddModalOpen(false);
          }}
        />
      )}

      {selectedInterview && (
        <InterviewModal interview={selectedInterview} onClose={() => setSelectedInterview(null)} />
      )}
    </div>
  );
}

export default Interview;
