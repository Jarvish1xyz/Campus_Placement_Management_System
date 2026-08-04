import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/auth/LandingPage";
import LoginPage from "../pages/auth/LoginPage";
import RegistrationPage from "../pages/auth/RegistrationPage";

function PublicRoutes() {

    return (

        <Routes>

            <Route
                path="/"
                element={<LandingPage />}
            />

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register"
                element={<RegistrationPage />}
            />

        </Routes>

    );

}

export default PublicRoutes;