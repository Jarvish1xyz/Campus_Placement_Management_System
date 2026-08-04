import { useState } from "react";
import {
    X,
    Save,
    BriefcaseBusiness,
    IndianRupee,
    FileText,
    CalendarDays,
    GraduationCap,
    CircleAlert,
    Building2,
    ChevronDown,
    // openDropdown
} from "lucide-react";

function AddPlacementDriveModal({ company = [], onClose, onAdd }) {
    const [form, setForm] = useState({
        jobRole: "",
        startingPackage: "",
        endingPackage: "",
        description: "",
        registrationDeadline: "",
        driveDate: "",
        minimumCGPA: "",
        currentBacklog: "",
    });
    const [openDropdown, setOpenDropdown] = useState("");

    const handleChange = (key, value) => {
        value = company.find((cmp) => cmp.name===value)?.id;
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => {
        onAdd({
            ...form,
            status: "Upcoming",
        });
        onClose();
    };

    const Dropdown = ({
        id,
        label,
        value,
        options,
        onSelect,
        icon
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

                <div className="flex items-center gap-3">

                    {icon}

                    <span>
                        {value || `Select ${label}`}
                    </span>

                </div>

                <ChevronDown
                    size={18}
                    className={`transition ${openDropdown === id
                        ? "rotate-180"
                        : ""
                        }`}
                />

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
                            className="block w-full px-5 py-3 text-left text-sm font-semibold transition hover:bg-blue-50"
                        >
                            {item.label}
                        </button>

                    ))}

                </div>

            )}

        </div>

    );

    return (
        <div className="fixed inset-0 z-50 bg-black/40 p-6 backdrop-blur-sm">
            <div className="mx-auto flex h-full max-w-3xl items-center justify-center">
                <div className="w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl animate-in zoom-in duration-300">
                    <div className="flex items-center justify-between border-b border-slate-100 p-8">
                        <div>
                            <h2 className="flex items-center gap-3 text-2xl font-black text-slate-800">
                                <BriefcaseBusiness className="text-blue-600" />
                                Add Placement Drive
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Create a new placement drive opportunity.
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="rounded-full p-2 transition hover:bg-slate-100"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8">
                        <div className="grid gap-5 md:grid-cols-2">
                            <Dropdown
                                id="company"
                                label="Company"
                                value={form.company}
                                icon={<Building2 size={18} className="text-blue-600" />}
                                options={company.map((d) => ({
                                    label: d.name || d,
                                    value: d.name || d
                                }))}
                                onSelect={(item) =>
                                    handleChange("companyId", item.value)
                                }
                            />

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Job Role
                                </label>
                                <div className="relative">
                                    <BriefcaseBusiness size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        value={form.jobRole}
                                        onChange={(e) => handleChange("jobRole", e.target.value)}
                                        placeholder="Software Engineer"
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Salary Range
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="number"
                                            value={form.startingPackage}
                                            onChange={(e) => handleChange("startingPackage", e.target.value)}
                                            placeholder="Starting"
                                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                        />
                                    </div>
                                    <div className="relative">
                                        <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="number"
                                            value={form.endingPackage}
                                            onChange={(e) => handleChange("endingPackage", e.target.value)}
                                            placeholder="Ending"
                                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                Description
                            </label>
                            <div className="relative">
                                <FileText size={18} className="absolute left-4 top-4 text-slate-400" />
                                <textarea
                                    value={form.description}
                                    onChange={(e) => handleChange("description", e.target.value)}
                                    placeholder="Describe the opportunity..."
                                    rows="4"
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="mt-5 grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Registration Deadline
                                </label>
                                <div className="relative">
                                    <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="date"
                                        value={form.registrationDeadline}
                                        onChange={(e) => handleChange("registrationDeadline", e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Drive Date
                                </label>
                                <div className="relative">
                                    <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="date"
                                        value={form.driveDate}
                                        onChange={(e) => handleChange("driveDate", e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Minimum CGPA
                                </label>
                                <div className="relative">
                                    <GraduationCap size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="10"
                                        value={form.minimumCGPA}
                                        onChange={(e) => handleChange("minimumCGPA", e.target.value)}
                                        placeholder="7.50"
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                                    Current Backlog
                                </label>
                                <div className="relative">
                                    <CircleAlert size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="number"
                                        min="0"
                                        max="8"
                                        value={form.currentBacklog}
                                        onChange={(e) => handleChange("currentBacklog", e.target.value)}
                                        placeholder="0"
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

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
                            Save Drive
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddPlacementDriveModal;
