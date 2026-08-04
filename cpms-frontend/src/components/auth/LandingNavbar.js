import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function LandingNavbar() {

    return (

        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">

            <div className="max-w-7xl mx-auto h-16 px-8 flex justify-between items-center">

                <Link
                    to="/"
                    className="flex items-center gap-3"
                >

                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">

                        <GraduationCap size={22} />

                    </div>

                    <div>

                        <h1 className="font-bold text-slate-800 text-lg">
                            CPMS
                        </h1>

                        <p className="text-xs text-slate-500">
                            Campus Placement Management
                        </p>

                    </div>

                </Link>

                <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">

                    <a href="#features" className="hover:text-blue-600">
                        Features
                    </a>

                    <a href="#stats" className="hover:text-blue-600">
                        Statistics
                    </a>

                    <a href="#how" className="hover:text-blue-600">
                        How It Works
                    </a>

                </nav>

                <div className="flex gap-3">

                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </header>

    );

}

export default LandingNavbar;