import React, { useState } from "react";
import {
    GraduationCap,
    Plus,
    Trash2,
    ChevronLeft,
    Building2,
    Award
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AddStudentModal from "./AddStudentModal";
import StudentModal from "./StudentModal";

function Students({
    students = [],
    onAdd,
    onDelete,
    departments = [],
    course = [],
}) {

    const navigate = useNavigate();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState("");

    const openStudent = (id) => {
        setSelectedStudent(id);
        setIsStudentModalOpen(true);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Placed":
                return "bg-emerald-100 text-emerald-700";

            case "Interview":
                return "bg-amber-100 text-amber-700";

            case "Shortlisted":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-slate-100 text-slate-600";
        }
    };
    console.log(students);
    console.log(departments);
    console.log(course);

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

                            Students
                        </h1>

                        <p className="mt-2 font-medium text-slate-500">
                            Manage registered students for placement drives.
                        </p>

                    </div>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95"
                    >
                        <Plus size={20} />

                        Add Student
                    </button>

                </div>

                {/* Grid */}

                {students.length === 0 ? (

                    <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white py-24 text-center">

                        <GraduationCap
                            size={60}
                            className="mx-auto mb-5 text-slate-300"
                        />

                        <h2 className="text-2xl font-black text-slate-700">
                            No Students Found
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Add your first student to begin.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {students.map((student) => (
                            // (student.IsDeleted==false) &&
                            <div
                                key={student.id}
                                onClick={() => openStudent(student.id)}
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
                                                {student.name}
                                            </h2>

                                            <p className="text-sm text-slate-400">
                                                {student.email}
                                            </p>

                                        </div>

                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(student.id);
                                        }}
                                        className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                                {/* Details */}

                                <div className="mt-6 space-y-3">

                                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">

                                        <Building2
                                            size={18}
                                            className="text-blue-600"
                                        />

                                        <div>

                                            <p className="text-xs uppercase tracking-wider text-slate-400">
                                                Department
                                            </p>

                                            <p className="font-bold text-slate-700">
                                                {departments.find((dept) => dept.id === student.departmentId)?.name || "N/A"}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="grid grid-cols-2 gap-3">

                                        <div className="rounded-xl bg-slate-50 p-3">

                                            <p className="text-xs uppercase tracking-wider text-slate-400">
                                                Semester
                                            </p>

                                            <h3 className="text-xl font-black text-slate-700">
                                                {student.semester}
                                            </h3>

                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-3">

                                            <p className="text-xs uppercase tracking-wider text-slate-400">
                                                CGPA
                                            </p>

                                            <h3 className="text-xl font-black text-slate-700">
                                                {student.cgpa}
                                            </h3>

                                        </div>

                                    </div>

                                </div>

                                {/* Footer */}

                                <div className="mt-6 flex items-center justify-between">

                                    <div className="flex items-center gap-2">

                                        <Award
                                            size={16}
                                            className="text-amber-500"
                                        />

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(
                                                student.placementStatus
                                            )}`}
                                        >
                                            {student.placementStatus || "Not Applied"}
                                        </span>

                                    </div>

                                    <span className="text-xs font-semibold text-slate-400">
                                        View Profile →
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {/* Add Modal */}

            {isAddModalOpen && (

                <AddStudentModal
                    departments={departments}
                    course={course}
                    onClose={() => setIsAddModalOpen(false)}
                    onAdd={(data) => {
                        onAdd(data);
                        setIsAddModalOpen(false);
                    }}
                />

            )}

            {/* Student Modal */}

            {isStudentModalOpen && (

                <StudentModal
                    studentId={selectedStudent}
                    onClose={() => setIsStudentModalOpen(false)}
                    departments={departments}
                />

            )}

        </div>
    );
}

export default Students;