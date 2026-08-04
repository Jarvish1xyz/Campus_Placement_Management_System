import {
    Users,
    GraduationCap,
    Building2,
    TrendingUp,
} from "lucide-react";

function Card({ title, value, icon }) {

    return (

        <div className="bg-slate-50 rounded-xl p-4">

            <div className="flex justify-between">

                <span className="text-slate-500">

                    {title}

                </span>

                {icon}

            </div>

            <h2 className="text-3xl font-bold mt-4">

                {value}

            </h2>

        </div>

    );

}

function DashboardPreview() {

    return (

        <div className="bg-white rounded-3xl shadow-2xl p-8">

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h2 className="font-bold text-xl">

                        Dashboard

                    </h2>

                    <p className="text-slate-500 text-sm">

                        University Overview

                    </p>

                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center">

                    <Building2 size={22} />

                </div>

            </div>

            <div className="grid grid-cols-2 gap-4">

                <Card

                    title="Students"

                    value="356"

                    icon={<Users className="text-blue-600" />}

                />

                <Card

                    title="Placed"

                    value="142"

                    icon={<TrendingUp className="text-green-600" />}

                />

                <Card

                    title="Departments"

                    value="20"

                    icon={<GraduationCap className="text-orange-500" />}

                />

                <Card

                    title="CGPA"

                    value="8.36"

                    icon={<TrendingUp className="text-purple-600" />}

                />

            </div>

            <div className="mt-8">

                <h3 className="font-semibold mb-4">

                    Recent Students

                </h3>

                <div className="space-y-3">

                    {[
                        ["Milan Sinha","Eligible"],
                        ["Rahul Patel","Placed"],
                        ["Anjali Singh","Eligible"]
                    ].map((student,index)=>(

                        <div
                            key={index}
                            className="flex justify-between bg-slate-50 rounded-xl p-3"
                        >

                            <span>{student[0]}</span>

                            <span className="text-blue-600 font-semibold">

                                {student[1]}

                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default DashboardPreview;