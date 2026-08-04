import { PageHeader } from "../../components/common";

function StudentDashboard() {

    return (

        <>

            <PageHeader
                title="Student Dashboard"
                subtitle="Welcome back."
            />

            <div className="grid grid-cols-4 gap-6">

                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <h3 className="text-slate-500">CGPA</h3>
                    <h2 className="text-3xl font-bold mt-2">8.36</h2>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <h3 className="text-slate-500">Semester</h3>
                    <h2 className="text-3xl font-bold mt-2">5</h2>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <h3 className="text-slate-500">Status</h3>
                    <h2 className="text-3xl font-bold mt-2 text-blue-600">
                        Eligible
                    </h2>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <h3 className="text-slate-500">Applications</h3>
                    <h2 className="text-3xl font-bold mt-2">0</h2>
                </div>

            </div>

        </>

    );

}

export default StudentDashboard;