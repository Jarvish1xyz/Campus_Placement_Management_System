import { GraduationCap } from "lucide-react";

function LandingFooter() {

    return (

        <footer className="bg-slate-900 text-white mt-24">

            <div className="max-w-7xl mx-auto px-8 py-14">

                <div className="grid md:grid-cols-2 gap-10">

                    <div>

                        <div className="flex items-center gap-3 mb-4">

                            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center">

                                <GraduationCap />

                            </div>

                            <div>

                                <h2 className="font-bold text-xl">

                                    CPMS

                                </h2>

                                <p className="text-slate-400 text-sm">

                                    Campus Placement Management System

                                </p>

                            </div>

                        </div>

                        <p className="text-slate-400 leading-7">

                            A modern placement management platform for
                            universities and students.

                        </p>

                    </div>

                    <div className="flex justify-end">

                        <div>

                            <h3 className="font-semibold mb-4">

                                Quick Links

                            </h3>

                            <ul className="space-y-3 text-slate-400">

                                <li>Home</li>

                                <li>Login</li>

                                <li>Register</li>

                                <li>Features</li>

                            </ul>

                        </div>

                    </div>

                </div>

                <hr className="border-slate-700 my-10"/>

                <p className="text-center text-slate-500">

                    © 2026 CPMS. All Rights Reserved.

                </p>

            </div>

        </footer>

    );

}

export default LandingFooter;