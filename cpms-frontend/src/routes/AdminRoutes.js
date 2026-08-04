import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../components/layouts/AdminLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import StudentManagement from "../pages/admin/StudentManagement";
import CompanyPage from "../pages/admin/CompanyPage";
import AdminProfile from "../pages/admin/AdminProfile";

function AdminRoutes() {

    return (

        <Routes>

            <Route element={<AdminLayout />}>

                <Route
                    path="/dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/students"
                    element={<StudentManagement />}
                />

                <Route
                    path="/companies"
                    element={<CompanyPage />}
                />

                <Route
                    path="/profile"
                    element={<AdminProfile />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/admin/dashboard" replace />}
                />

            </Route>

        </Routes>

    );

}

export default AdminRoutes;