import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardPreview from "./DashboardPreview";

function HeroSection() {

    return (

        <section className="max-w-7xl mx-auto px-8 py-24">

            <div className="grid lg:grid-cols-2 gap-20 items-center">

                <div>

                    <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold mb-6">

                        <CheckCircle size={18} />

                        Smart Placement Solution

                    </span>

                    <h1 className="text-6xl font-black leading-tight text-slate-800">

                        Campus Placement

                        <br />

                        Management

                        <span className="text-blue-600">

                            {" "}System

                        </span>

                    </h1>

                    <p className="mt-8 text-lg text-slate-600 leading-8">

                        Manage students, placement records, eligibility,
                        departments and university information using
                        one modern platform.

                    </p>

                    <div className="flex gap-5 mt-10">

                        <Link
                            to="/login"
                            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition"
                        >

                            Login

                            <ArrowRight size={18} />

                        </Link>

                        <Link
                            to="/register"
                            className="px-8 py-4 rounded-2xl border border-slate-300 hover:bg-white transition"
                        >

                            Register University

                        </Link>

                    </div>

                </div>

                <DashboardPreview />

            </div>

        </section>

    );

}

export default HeroSection;