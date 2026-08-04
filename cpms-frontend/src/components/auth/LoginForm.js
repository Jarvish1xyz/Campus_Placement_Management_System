import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormField from "./FormField";
import PasswordField from "./PasswordField";
import RoleSelector from "./RoleSelector";

import { validateLogin } from "../../utils/validation";
import { login } from "../../utils/auth";

function LoginForm() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        role: "admin",
        email: "",
        password: ""

    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        // validation...

        const result = login({
            role: form.role,
            email: form.email,
            password: form.password
        });

        if (!result) {

            setErrors({
                login: "Login failed."
            });

            return;
        }

        if (result.success) {

            if (result.role === "admin") {

                navigate("/admin/dashboard");

            } else {

                navigate("/student/dashboard");

            }

        } else {

            setErrors({
                login: result.message
            });

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-lg p-10 w-full"
        >

            <RoleSelector
                role={form.role}
                setRole={(selectedRole) =>
                    setForm({
                        ...form,
                        role: selectedRole
                    })
                }
            />

            <FormField

                label="Email"

                name="email"

                value={form.email}

                onChange={handleChange}

                error={errors.email}

                placeholder="Enter email"

            />

            <PasswordField

                label="Password"

                name="password"

                value={form.password}

                onChange={handleChange}

                error={errors.password}

            />

            <button

                className="w-full mt-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"

            >

                Login

            </button>

        </form>

    );

}

export default LoginForm;