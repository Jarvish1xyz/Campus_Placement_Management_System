import { useState, useEffect, useCallback } from "react";
import {
    X,
    Pencil,
    Save,
    User,
    Mail,
    Phone,
    Hash,
    GraduationCap,
    Building2,
    Award,
    ChevronDown,
    FileText,
    BriefcaseBusiness,
    CalendarDays,
} from "lucide-react";

import API from "../../api";
import { useNotice } from "../../NoticeContext";

function StudentModal({
    studentId,
    onClose,
    departments = []
}) {

    const { triggerNotice, triggerConfirm } = useNotice();

    const [loading, setLoading] = useState(true);

    const [student, setStudent] = useState(null);

    const [isEdit, setIsEdit] = useState(false);

    const [openDropdown, setOpenDropdown] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        enrollmentId: "",
        mobileNumber: "",
        departmentId: "",
        semester: "",
        gender: "",
        cgpa: "",
        placementStatus: ""
    });

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const fetchStudent = useCallback(async () => {

        try {

            setLoading(true);

            const res = await API.get(
                `/api/Student/${studentId}`
            );

            setStudent(res.data);

            setForm({

                name: res.data.name || "",

                email: res.data.email || "",

                enrollmentId:
                    res.data.enrollmentId || "",

                mobileNumber:
                    res.data.mobileNumber || "",

                departmentId:
                    res.data.departmentId || "",

                semester:
                    res.data.semester || "",

                gender:
                    res.data.gender || "",

                cgpa:
                    res.data.cgpa || "",

                placementStatus:
                    res.data.placementStatus ||
                    "Not Applied"

            });

        } catch (err) {

            triggerNotice(
                "Failed to fetch student.",
                "error"
            );

        } finally {

            setLoading(false);

        }

    }, [triggerNotice]);

    useEffect(() => {
        fetchStudent();
    }, []);

    const handleUpdate = () => {

        triggerConfirm(

            "Update student details?",

            async () => {

                try {

                    await API.patch(
                        `/api/Student/${studentId}`,
                        ...form
                    );

                    await fetchStudent();

                    setIsEdit(false);

                    triggerNotice(
                        "Student updated.",
                        "success"
                    );

                } catch {

                    triggerNotice(
                        "Update failed.",
                        "error"
                    );

                }

            },

            "primary"

        );

    };

    const Dropdown = ({
        id,
        label,
        value,
        options,
        onSelect
    }) => (

        <div className="relative">

            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                {label}
            </label>

            <button
                type="button"
                onClick={() =>
                    setOpenDropdown(
                        openDropdown === id ? "" : id
                    )
                }
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold"
            >

                <span>
                    {value || `Select ${label}`}
                </span>

                <ChevronDown size={18} />

            </button>

            {openDropdown === id && (

                <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                    {options.map((item, index) => (

                        <button
                            key={index}
                            type="button"
                            onClick={() => {

                                onSelect(item);

                                setOpenDropdown("");

                            }}
                            className="block w-full px-5 py-3 text-left text-sm font-semibold hover:bg-blue-50"
                        >
                            {item.label}
                        </button>

                    ))}

                </div>

            )}

        </div>

    );

    const InfoCard = ({ title, value }) => (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {title}
            </p>
            <p className="mt-2 font-semibold text-slate-700">
                {value || "-"}
            </p>
        </div>
    );

    if (loading) {

        return (

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

                <div className="rounded-3xl bg-white px-10 py-8 shadow-xl">

                    <p className="font-bold text-slate-600">
                        Loading Student...
                    </p>

                </div>

            </div>

        );

    }

    if (!student) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm">

            <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-2xl">

                {/* Hero */}

                <div className="relative rounded-t-[2.5rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 px-8 pb-16 pt-8 text-white">

                    <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

                    <div className="relative z-10 flex items-start justify-between">

                        <div className="flex gap-5">

                            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10">

                                <GraduationCap size={36} />

                            </div>

                            <div>

                                <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-100">

                                    Student Profile

                                </p>

                                {isEdit ? (

                                    <input
                                        value={form.name}
                                        onChange={(e) =>
                                            handleChange(
                                                "name",
                                                e.target.value
                                            )
                                        }
                                        className="mt-3 w-full rounded-2xl border border-white/20 bg-white/20 px-4 py-3 text-3xl font-black outline-none"
                                    />

                                ) : (

                                    <h2 className="mt-2 text-4xl font-black">

                                        {student.name}

                                    </h2>

                                )}

                                <div className="mt-6 flex flex-wrap gap-3">

                                    <div className="rounded-2xl bg-white/10 px-4 py-2 font-bold">

                                        {departments.find(d => d.id === student.departmentId)?.name || "N/A"}

                                    </div>

                                    <div className="rounded-2xl bg-white/10 px-4 py-2 font-bold">

                                        Semester {student.semester}

                                    </div>

                                    <div className="rounded-2xl bg-white/10 px-4 py-2 font-bold">

                                        CGPA {student.cgpa}

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div className="flex gap-3">

                            {!isEdit ? (

                                <button
                                    onClick={() =>
                                        setIsEdit(true)
                                    }
                                    className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-800"
                                >

                                    <Pencil size={18} />

                                    Edit

                                </button>

                            ) : (

                                <button
                                    onClick={handleUpdate}
                                    className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-bold text-white"
                                >

                                    <Save size={18} />

                                    Save

                                </button>

                            )}

                            <button
                                onClick={onClose}
                                className="rounded-2xl bg-white/10 p-3"
                            >

                                <X size={24} />

                            </button>

                        </div>

                    </div>

                </div>

                {/* Body starts here */}
                <div className="flex-1 overflow-y-auto bg-slate-50 p-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                        {/* Left Column */}

                        <div className="space-y-8 lg:col-span-2">

                            {/* Personal Information */}

                            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

                                <div className="mb-6 flex items-center gap-3">

                                    <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                                        <User size={22} />
                                    </div>

                                    <div>

                                        <h3 className="text-xl font-black text-slate-800">
                                            Personal Information
                                        </h3>

                                        <p className="text-sm text-slate-400">
                                            Basic student details.
                                        </p>

                                    </div>

                                </div>

                                <div className="grid gap-5 md:grid-cols-2">

                                    {/* Name */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Name
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.name}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                {student.name}
                                            </div>

                                        )}

                                    </div>

                                    {/* Email */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Email
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.email}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "email",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                {student.email}
                                            </div>

                                        )}

                                    </div>

                                    {/* Enrollment */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Enrollment No.
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.enrollmentId}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "enrollmentId",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                {student.enrollmentId}
                                            </div>

                                        )}

                                    </div>

                                    {/* mobileNumbe */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Mobile Number
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.mobileNumber}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "mobileNumber",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                {student.mobileNumber || "-"}
                                            </div>

                                        )}

                                    </div>

                                </div>

                            </div>

                            {/* Academic Information */}

                            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

                                <div className="mb-6 flex items-center gap-3">

                                    <div className="rounded-2xl bg-violet-50 p-3 text-violet-600">
                                        <GraduationCap size={22} />
                                    </div>

                                    <div>

                                        <h3 className="text-xl font-black text-slate-800">
                                            Academic Information
                                        </h3>

                                        <p className="text-sm text-slate-400">
                                            Academic profile.
                                        </p>

                                    </div>

                                </div>

                                <div className="grid gap-5 md:grid-cols-2">

                                    {isEdit ? (

                                        <>
                                            <Dropdown
                                                id="department"
                                                label="Department"
                                                value={form.department}
                                                options={departments.map(d => ({
                                                    label: d.name || d,
                                                    value: d.name || d
                                                }))}
                                                onSelect={(item) =>
                                                    handleChange(
                                                        "department",
                                                        item.value
                                                    )
                                                }
                                            />

                                            <Dropdown
                                                id="semester"
                                                label="Semester"
                                                value={form.semester}
                                                options={[1, 2, 3, 4, 5, 6, 7, 8].map(i => ({
                                                    label: `Semester ${i}`,
                                                    value: i
                                                }))}
                                                onSelect={(item) =>
                                                    handleChange(
                                                        "semester",
                                                        item.value
                                                    )
                                                }
                                            />

                                            <Dropdown
                                                id="gender"
                                                label="Gender"
                                                value={form.gender}
                                                options={[
                                                    { label: "Male", value: "Male" },
                                                    { label: "Female", value: "Female" },
                                                    { label: "Other", value: "Other" }
                                                ]}
                                                onSelect={(item) =>
                                                    handleChange(
                                                        "gender",
                                                        item.value
                                                    )
                                                }
                                            />

                                            <div>

                                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                                    CGPA
                                                </label>

                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={form.cgpa}
                                                    onChange={(e) =>
                                                        handleChange(
                                                            "cgpa",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                                />

                                            </div>

                                        </>

                                    ) : (

                                        <>
                                            <InfoCard
                                                title="Department"
                                                value={departments.find((dept) => dept.id === student.departmentId)?.name || "N/A"}
                                            />

                                            <InfoCard
                                                title="Semester"
                                                value={`Semester ${student.semester}`}
                                            />

                                            <InfoCard
                                                title="CGPA"
                                                value={student.cgpa}
                                            />
                                        </>

                                    )}

                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentModal;