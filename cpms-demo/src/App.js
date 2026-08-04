import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { NoticeProvider } from "./NoticeContext";

import Layout from "./components/pages/Layout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import Loading from "./components/pages/Loading";
import AdminDashboard from "./pages/AdminPages";
import StudentPage from "./pages/admin/StudentManagement";
import CompanyManagement from "./pages/admin/CompanyManagement";
import StudentDashboard from "./pages/student/StudentDashboard";
import CompanyDashboard from "./pages/company/CompanyDashboard";
import StudentPlacementDrive from "./pages/student/StudentPlacementDrive";
import StudentApplication from "./pages/student/StudentApplication";
import CompanyPlacementDrive from "./pages/company/CompanyPlacementDrive";
import CompanyInterview from "./pages/company/CompanyInterview";

function App() {
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [isLogin, setIsLogin] = useState(() => !!localStorage.getItem("token"));

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    setIsLogin(!!token);
    setUser(storedUser);
    setAuthLoading(false);
  }, []);

  const handleAuthChange = (role) => {
    localStorage.setItem("token","HelloMyNameIsMilan");
    const token = localStorage.getItem("token");
    const user = {
      role: role
      // role: "company"
    }
    localStorage.setItem("user",JSON.stringify(user));
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    setIsLogin(!!token);
    setUser(storedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLogin(false);
    setUser(null);
  };

  if (authLoading) {
    return <Loading />;
  }

  return (
    <NoticeProvider>
      <BrowserRouter>
        <Routes>

          {!isLogin ? (
            <>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage onLogin={handleAuthChange} />} />
              <Route path="/register" element={<RegistrationPage />} />
            </>
          ) : (

            <Route path="/" element={<Layout onLogout={handleLogout} />}>

              <Route index element={
                user?.role === "admin" ? (
                  <AdminDashboard />
                ) : user?.role === "student" ? (
                  <StudentDashboard />
                ) : user?.role === "company" ? (
                  <CompanyDashboard />
                ) : (
                  <Navigate to="/login" />
                )
              }
              />

              {user?.role === "admin" && (
                <>
                  <Route path="/students" element={<StudentPage />} />
                  <Route path="/companies" element={<CompanyManagement />} />
                </>
              )}

              {user?.role === "student" && (
                <>
                  <Route path="/placement-drive" element={<StudentPlacementDrive />} />
                  <Route path="/applications" element={<StudentApplication />} />
                </>
              )}

              {user?.role === "company" && (
                <>
                  <Route path="/company-dashboard" element={<CompanyDashboard />} />
                  <Route path="/company-placement-drive" element={<CompanyPlacementDrive />} />
                  <Route path="/company-interview" element={<CompanyInterview />} />
                </>
              )}

              {/* <Route path="/admin/profile" element={<AdminProfile />} />
              <Route path="/driver/profile" element={<DriverProfile />} />
              <Route path="/student/profile" element={<StudentProfile />} /> */}
            </Route>
          )}
          {/* PUBLIC */}

          {/* PROTECTED */}

          {/* <Route path="*" element={<Navigate to="/" />} /> */}
        </Routes>
      </BrowserRouter>
    </NoticeProvider>
  );
}

export default App;