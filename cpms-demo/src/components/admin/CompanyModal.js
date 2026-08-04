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
    CalendarDays
} from "lucide-react";

// import API from "../../api";
import { useNotice } from "../../NoticeContext";
import Company from "./Company";

function CompanyModal({
    companyId,
    onClose
}) {

    const { triggerNotice, triggerConfirm } = useNotice();

    const [loading, setLoading] = useState(true);

    const [company, setCompany] = useState(null);

    const [isEdit, setIsEdit] = useState(false);

    const [openDropdown, setOpenDropdown] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        websiteUrl: "",
        mobileNumber: ""
    });

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const fetchCompany = useCallback(async () => {

        try {

            setLoading(true);

            const res = await API.get(
                `/api/Company/${companyId}`
            );

            setCompany(res.data);

            setForm({

                name: res.data.name || "",

                email: res.data.email || "",

                websiteUrl:
                    res.data.websiteUrl || "",

                mobileNumber:
                    res.data.mobileNumber || "",
            });

        } catch (err) {

            triggerNotice(
                "Failed to fetch Company.",
                "error"
            );

        } finally {

            setLoading(false);

        }

    }, [companyId, triggerNotice]);

    useEffect(() => {
        fetchCompany();
    }, []);

    const handleUpdate = () => {

        triggerConfirm(

            "Update Company details?",

            async () => {

                try {

                    await API.patch(
                        `/api/Company/${companyId}`,
                        ...form
                    );

                    await fetchCompany();

                    setIsEdit(false);

                    triggerNotice(
                        "Company updated.",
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

    if (loading) {

        return (

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

                <div className="rounded-3xl bg-white px-10 py-8 shadow-xl">

                    <p className="font-bold text-slate-600">
                        Loading Company...
                    </p>

                </div>

            </div>

        );

    }

    if (!company) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm">

            <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-2xl">

                {/* Hero */}

                <div className="relative rounded-t-[2.5rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 px-8 pb-16 pt-8 text-white">

                    <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

                    <div className="relative z-10 flex items-start justify-between">

                        <div className="flex gap-5">

                            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10">

                                <Building2 size={36} />

                            </div>

                            <div>

                                <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-100">

                                    Company Profile

                                </p>

                                {isEdit ? (

                                    <input
                                        value={form.name}
                                        onChange={(e) =>
                                            handleChange(
                                                "Name",
                                                e.target.value
                                            )
                                        }
                                        className="mt-3 w-full rounded-2xl border border-white/20 bg-white/20 px-4 py-3 text-3xl font-black outline-none"
                                    />

                                ) : (

                                    <h2 className="mt-2 text-4xl font-black">

                                        {company.name}

                                    </h2>

                                )}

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
                                            Company Information
                                        </h3>

                                        <p className="text-sm text-slate-400">
                                            Basic company details.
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
                                                {company.name}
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
                                                {company.email}
                                            </div>

                                        )}

                                    </div>

                                    {/* Enrollment */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Website
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.websiteUrl}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "WebsiteUrl",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <a href={company.websiteUrl} target="_blank">
                                                <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                    {company.websiteUrl}
                                                </div>
                                            </a>

                                        )}

                                    </div>

                                    {/* Phone */}

                                    <div>

                                        <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                            Phone
                                        </label>

                                        {isEdit ? (

                                            <input
                                                value={form.mobileNumber}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "MobileNumber",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
                                            />

                                        ) : (

                                            <div className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold">
                                                {company.mobileNumber || "-"}
                                            </div>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CompanyModal;