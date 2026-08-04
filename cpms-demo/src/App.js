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
import PlacementDriveManagement from "./pages/admin/PlacementDriveManagement";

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
    }
    localStorage.setItem("user",JSON.stringify(user));
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    setIsLogin(!!token);
    setUser(storedUser);
  };

  const handleLogout = () => {
    const token = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    setIsLogin(!!token);
    setUser(storedUser);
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
                ) : (
                  <Navigate to="/login" />
                )
              }
              />

              {user?.role === "admin" && (
                <>
                  <Route path="/students" element={<StudentPage />} />
                  <Route path="/companies" element={<CompanyManagement />} />
                  <Route path="/placement-drive" element={<PlacementDriveManagement />} />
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