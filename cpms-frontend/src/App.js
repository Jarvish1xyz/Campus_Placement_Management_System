import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicRoutes from "./routes/PublicRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import StudentRoutes from "./routes/StudentRoutes";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/*"
                    element={<PublicRoutes />}
                />

                <Route
                    path="/admin/*"
                    element={<AdminRoutes />}
                />

                <Route
                    path="/student/*"
                    element={<StudentRoutes />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;