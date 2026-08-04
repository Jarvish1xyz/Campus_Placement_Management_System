import React, { useState } from "react";
import {
    GraduationCap,
    Plus,
    Trash2,
    ChevronLeft,
    Building2,
    Award,
    Link
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AddStudentModal from "./AddStudentModal";
import StudentModal from "./StudentModal";
import AddCompanyModal from "./AddCompanyModal";
import CompanyModal from "./CompanyModal";

function Company({
    company = [],
    onAdd,
    onDelete,
    departments = []
}) {

    const navigate = useNavigate();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState("");

    const openCompany = (id) => {
        setSelectedCompany(id);
        setIsCompanyModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            {/* Back */}

            <button
                onClick={() => navigate(-1)}
                className="group mb-8 flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600"
            >
                <ChevronLeft
                    size={18}
                    className="transition group-hover:-translate-x-1"
                />
                Go Back
            </button>

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-10 flex items-center justify-between">

                    <div>

                        <h1 className="flex items-center gap-3 text-3xl font-black text-slate-800">
                            <GraduationCap
                                className="text-blue-600"
                                size={32}
                            />

                            Companies
                        </h1>

                        <p className="mt-2 font-medium text-slate-500">
                            Manage registered companies for placement drives.
                        </p>

                    </div>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95"
                    >
                        <Plus size={20} />

                        Add Company
                    </button>

                </div>

                {/* Grid */}

                {company.length === 0 ? (

                    <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white py-24 text-center">

                        <Building2
                            size={60}
                            className="mx-auto mb-5 text-slate-300"
                        />

                        <h2 className="text-2xl font-black text-slate-700">
                            No Companies Found
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Add your first Company to begin.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {company.map((company) => (

                            <div
                                key={company.id}
                                onClick={() => openCompany(company.id)}
                                className="cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* Top */}

                                <div className="flex items-start justify-between">

                                    <div className="flex gap-4">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                            <GraduationCap size={24} />
                                        </div>

                                        <div>

                                            <h2 className="text-lg font-black text-slate-800">
                                                {company.name}
                                            </h2>

                                            <p className="text-sm text-slate-400">
                                                {company.email}
                                            </p>

                                        </div>

                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(company.id);
                                        }}
                                        className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                                {/* Details */}

                                <div className="mt-6 space-y-3">

                                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">

                                        <Link
                                            size={18}
                                            className="text-blue-600"
                                        />

                                        <a href={company.websiteUrl} target="_blank">
                                            <div>

                                                <p className="text-xs uppercase tracking-wider text-slate-400">
                                                    Website
                                                </p>

                                                <p className="font-bold text-slate-700">
                                                    {company.websiteUrl}
                                                </p>

                                            </div>
                                        </a>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {/* Add Modal */}

            {isAddModalOpen && (

                <AddCompanyModal
                    onClose={() => setIsAddModalOpen(false)}
                    onAdd={(data) => {
                        onAdd(data);
                        setIsAddModalOpen(false);
                    }}
                />

            )}

            {/* Student Modal */}

            {isCompanyModalOpen && (

                <CompanyModal
                    companyId={selectedCompany}
                    onClose={() => setIsCompanyModalOpen(false)}
                />

            )}

        </div>
    );
}

export default Company;