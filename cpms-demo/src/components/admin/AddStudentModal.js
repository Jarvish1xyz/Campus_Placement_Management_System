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
  GraduationCap
} from "lucide-react";

function AddStudentModal({
  onClose,
  onAdd,
  course = [],
  departments = []
}) {

  const [openDropdown, setOpenDropdown] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    enrollmentId: "",
    mobileNumber: "",
    department: "",
    course: "",
    semester: "",
    cgpa: "",
    activeBacklog: "",
    passingYear: "",
  });

  const handleChange = (key, value) => {
    setForm(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = () => {

    console.log(form);

    onAdd(form);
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

    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:p-6">

      <div className="mx-auto flex min-h-full max-w-6xl items-center justify-center py-4">

        <div className="flex w-full max-w-2xl max-h-[90vh] flex-col overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl animate-in zoom-in duration-300">

          {/* Header */}

          <div className="flex items-center justify-between border-b border-slate-100 p-8">

            <div>

              <h2 className="flex items-center gap-3 text-2xl font-black text-slate-800">

                <GraduationCap
                  className="text-blue-600"
                />

                Add Student

              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Register a new student.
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

          <div className="flex-1 overflow-y-auto px-5 py-6">

            {/* Name */}

            <div>

              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                Name
              </label>

              <div className="relative">

                <User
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
                  placeholder="Student Name"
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

            <div className="grid grid-cols-2 gap-5">

              {/* Enrollment */}

              <div>

                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Enrollment No.
                </label>

                <div className="relative">

                  <Hash
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    value={form.enrollmentId}
                    onChange={(e) =>
                      handleChange(
                        "enrollmentId",
                        e.target.value
                      )
                    }
                    placeholder="230120107001"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                  />

                </div>

              </div>

              {/* Phone */}

              <div>

                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Phone
                </label>

                <div className="relative">

                  <Phone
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
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none focus:border-blue-500"
                  />

                </div>

              </div>

            </div>
            {/* Department */}

            <Dropdown
              id="department"
              label="Department"
              value={form.department}
              icon={<Building2 size={18} className="text-blue-600" />}
              options={departments.map((d) => ({
                label: d.name || d,
                value: d.name || d
              }))}
              onSelect={(item) =>
                handleChange("department", item.value)
              }
            />
            <Dropdown
              id="course"
              label="Course"
              value={form.course}
              icon={<Building2 size={18} className="text-blue-600" />}
              options={course.map((d) => ({
                label: d.name || d,
                value: d.name || d
              }))}
              onSelect={(item) =>
                handleChange("course", item.value)
              }
            />

            <div className="grid grid-cols-2 gap-5">

              {/* Semester */}

              <Dropdown
                id="semester"
                label="Semester"
                value={
                  form.semester
                    ? `Semester ${form.semester}`
                    : ""
                }
                icon={
                  <GraduationCap
                    size={18}
                    className="text-blue-600"
                  />
                }
                options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({
                  label: `Semester ${s}`,
                  value: s.toString()
                }))}
                onSelect={(item) =>
                  handleChange("semester", item.value)
                }
              />

            </div>

            {/* CGPA */}

            <div>

              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                CGPA
              </label>

              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={form.cgpa}
                onChange={(e) =>
                  handleChange("cgpa", e.target.value)
                }
                placeholder="8.45"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:border-blue-500"
              />

            </div>
            <div>

              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                Active Backlog
              </label>

              <input
                type="number"
                step="1"
                min="1"
                max="8"
                value={form.activeBacklog}
                onChange={(e) =>
                  handleChange("activeBacklog", e.target.value)
                }
                placeholder="5"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:border-blue-500"
              />

            </div>
            <div>

              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                Passing Year
              </label>

              <input
                type="number"
                value={form.passingYear}
                onChange={(e) =>
                  handleChange("passingYear", e.target.value)
                }
                placeholder="2025"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:border-blue-500"
              />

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

export default AddStudentModal;