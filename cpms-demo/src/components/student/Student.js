import React, { useState } from "react";
import { GraduationCap, Plus, ChevronLeft, CalendarDays, BriefcaseBusiness, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AddApplicationModal from "./AddApplicationModal";
import StudentModal from "./StudentModal";

function Student({ drives = [], applications = [], onAdd }) {
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const openApplication = (application) => {
    setSelectedApplication(application);
    setIsApplicationModalOpen(true);
  };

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
              <GraduationCap className="text-blue-600" size={32} />
              Placement Drive & Applications
            </h1>
            <p className="mt-2 font-medium text-slate-500">Review upcoming drives and track your applications.</p>
          </div>

          <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95">
            <Plus size={20} />
            Add Application
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <BriefcaseBusiness size={20} className="text-blue-600" />
                <h2 className="text-xl font-black text-slate-800">Upcoming / Current Drives</h2>
              </div>

              {drives.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-400">No placement drives available right now.</div>
              ) : (
                drives.map((drive) => (
                  <div key={drive.id} className="mb-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-black text-slate-800">{drive.jobRole || drive.title || drive.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{drive.description || "New opportunity available"}</p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">{drive.status || "Upcoming"}</span>
                    </div>
                    <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-2"><CalendarDays size={16} className="text-blue-600" /> {drive.driveDate || "TBD"}</span>
                      <span className="flex items-center gap-2"><BriefcaseBusiness size={16} className="text-blue-600" /> {drive.companyName || "Company"}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <FileText size={20} className="text-blue-600" />
                <h2 className="text-xl font-black text-slate-800">Applications</h2>
              </div>

              {applications.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-400">No applications added yet.</div>
              ) : (
                applications.map((application) => (
                  <button key={application.id} onClick={() => openApplication(application)} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:bg-slate-100">
                    <div>
                      <p className="font-bold text-slate-800">{application.placementDriveName || `Drive ${application.placementDriveId}`}</p>
                      <p className="text-sm text-slate-500">Applied on {application.applicationDate}</p>
                    </div>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">{application.status || "Applied"}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {isAddModalOpen && (
        <AddApplicationModal
          drives={drives}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(data) => {
            onAdd(data);
            setIsAddModalOpen(false);
          }}
        />
      )}

      {isApplicationModalOpen && selectedApplication && (
        <StudentModal application={selectedApplication} onClose={() => setIsApplicationModalOpen(false)} />
      )}
    </div>
  );
}

export default Student;
