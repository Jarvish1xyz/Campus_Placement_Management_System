import { Routes, Route } from "react-router-dom";

import StudentLayout from "../components/layouts/StudentLayout";

import StudentDashboard from "../pages/student/StudentDashboard";
import StudentProfile from "../pages/student/StudentProfile";

function StudentRoutes() {

    return (

        <Routes>

            <Route element={<StudentLayout />}>

                <Route
                    path="dashboard"
                    element={<StudentDashboard />}
                />

                <Route
                    path="profile"
                    element={<StudentProfile />}
                />

            </Route>

        </Routes>

    );

}

export default StudentRoutes;