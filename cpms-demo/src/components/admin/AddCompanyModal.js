import { useState } from "react";
import {
    X,
    Save,
    User,
    Mail,
    Phone,
    Hash,
    Building2,
    ChevronDown,
    GraduationCap,
    Building
} from "lucide-react";

function AddCompanyModal({
    onClose,
    onAdd
}) {

    const [openDropdown, setOpenDropdown] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        websiteUrl: "",
        mobileNumber: "",
    });

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSubmit = () => {

        // if (
        //     !form.name ||
        //     !form.email ||
        //     !form.websiteUrl ||
        //     !form.mobileNumber
        // ) {
        //     return;
        // }

        onAdd(form);
    };


    return (

        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm p-6">

            <div className="mx-auto flex h-full max-w-6xl items-center justify-center">

                <div className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl animate-in zoom-in duration-300">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b border-slate-100 p-8">

                        <div>

                            <h2 className="flex items-center gap-3 text-2xl font-black text-slate-800">

                                <Building2
                                    className="text-blue-600"
                                />

                                Add Company

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Register a new Company.
                            </p>

                        </div>

                        <button
                            onClick={onClose}
                            className="rounded-full p-2 transition hover:bg-slate-100"
                        >
                            <X size={24} />
                        </button>

                    </div>

                    {/* Body */}

                    <div className="flex-1 overflow-y-auto ml-5 mr-5">

                        {/* Name */}

                        <div>

                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                Name
                            </label>

                            <div className="relative">

                                <Building
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={form.name}
                                    onChange={(e) =>
                                        handleChange(
                                            "name",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Company Name"
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                />

                            </div>

                        </div>

                        {/* Email */}

                        <div>

                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                Email
                            </label>

                            <div className="relative">

                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={form.email}
                                    onChange={(e) =>
                                        handleChange(
                                            "email",
                                            e.target.value
                                        )
                                    }
                                    placeholder="example@gmail.com"
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                />

                            </div>

                        </div>
                        <div>

                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                Website
                            </label>

                            <div className="relative">

                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={form.websiteUrl}
                                    onChange={(e) =>
                                        handleChange(
                                            "websiteUrl",
                                            e.target.value
                                        )
                                    }
                                    placeholder="www.company.com"
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                />

                            </div>

                        </div>
                        <div>

                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                Mobile NUmber
                            </label>

                            <div className="relative">

                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={form.mobileNumber}
                                    onChange={(e) =>
                                        handleChange(
                                            "mobileNumber",
                                            e.target.value
                                        )
                                    }
                                    placeholder="www.company.com"
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                />

                            </div>

                        </div>

                    </div>

                    {/* Footer */}

                    <div className="flex gap-4 border-t border-slate-100 bg-slate-50 p-8">

                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-2xl py-4 font-bold text-slate-500 transition hover:bg-slate-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 active:scale-95"
                        >
                            <Save size={20} />

                            Save Student
                        </button>

                    </div>

                </div>
            </div>

        </div>

    );

}

export default AddCompanyModal;