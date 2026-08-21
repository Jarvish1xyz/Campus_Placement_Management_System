import { useEffect, useRef, useState } from "react";
import { GraduationCap, ChevronDown, Building2, UserRound, ShieldCheck } from "lucide-react";
import { Button } from "../components/ui";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function LoginPage({ onLogin }) {
    const [role, setRole] = useState("admin");
    // const [roleName, setRoleName] = useState();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const dropdownRef = useRef(null);
    const roleOptions = [
        { id: 1, value: "admin", label: "University Admin / TPO", icon: <ShieldCheck size={18} className="text-blue-600" /> },
        { id: 2, value: "student", label: "Student", icon: <UserRound size={18} className="text-blue-600" /> },
        { id: 3, value: "company", label: "Company", icon: <Building2 size={18} className="text-blue-600" /> },
    ];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const submit = async (e) => {
        try {
            e.preventDefault();
            setError("");
    
            if (!email || !password) {
                return setError("Email and Password are required.");
            }
    
            if (!/^\S+@\S+\.\S+$/.test(email)) {
                return setError("Enter a valid email address.");
            }
    
            const login = await API.post("/api/Auth", {
                email: email,
                password: password,
                roleId: roleOptions.find(r => r.value == role).id
            })
    
            console.log(login);
            localStorage.setItem("token", "MilanSinha");
            localStorage.setItem("user", JSON.stringify(login.data));
    
            onLogin();
            navigate("/");
        }
        catch(err) {

        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
                {/* Logo */}
                <div className="mb-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                        <GraduationCap size={28} />
                    </div>

                    <h1 className="mt-4 text-2xl font-black">
                        Campus Placement
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Sign in to your CPMS workspace.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={submit} className="space-y-5">
                    {/* Custom Role Select */}
                    <div ref={dropdownRef} className="relative">
                        <label className="mb-1.5 block text-sm font-bold text-slate-600">
                            Role
                        </label>

                        <button
                            type="button"
                            onClick={() => setOpen(!open)}
                            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 font-semibold transition hover:border-blue-500 focus:border-blue-500 focus:outline-none"
                        >
                            <div className="flex items-center gap-3">
                                {roleOptions.find((item) => item.value === role)?.icon}
                                <span>
                                    {roleOptions.find((item) => item.value === role)?.label}
                                </span>
                            </div>

                            <ChevronDown
                                size={18}
                                className={`transition duration-200 ${
                                    open ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {open && (
                            <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                                {roleOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            setRole(option.value);
                                            setOpen(false);
                                        }}
                                        className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold transition hover:bg-blue-50 ${
                                            role === option.value
                                                ? "bg-blue-50 text-blue-600"
                                                : "text-slate-700"
                                        }`}
                                    >
                                        {option.icon}
                                        <span>{option.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1.5 block text-sm font-bold text-slate-600">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@campus.edu"
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1.5 block text-sm font-bold text-slate-600">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500"
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <span className="block text-sm font-medium text-red-500">
                            {error}
                        </span>
                    )}

                    {/* Submit */}
                    <Button type="submit" className="w-full">
                        Sign In
                    </Button>
                </form>

                {/* Footer */}
                <p className="mt-5 text-center text-xs text-slate-400">
                    Demo: Any valid email and password will work.
                </p>
            </div>
        </div>
    );
}