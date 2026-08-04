import adminAccounts from "../data/adminAccounts";
import { studentAccounts } from "../data/authData";

export const login = ({ role, email, password }) => {

    if (role === "admin") {

        const registeredUniversity = JSON.parse(
            localStorage.getItem("cpms_university")
        );

        // First check registered university
        if (
            registeredUniversity &&
            registeredUniversity.email === email &&
            registeredUniversity.password === password
        ) {

            localStorage.setItem(
                "cpms_user",
                JSON.stringify({
                    role: "admin",
                    universityName: registeredUniversity.universityName,
                    email
                })
            );

            return {
                success: true,
                role: "admin"
            };

        }

        // Demo Admin Accounts
        const admin = adminAccounts.find(
            (item) =>
                item.email === email &&
                item.password === password
        );

        if (admin) {

            localStorage.setItem(
                "cpms_user",
                JSON.stringify({
                    role: "admin",
                    universityName: admin.universityName,
                    email: admin.email
                })
            );

            return {
                success: true,
                role: "admin"
            };

        }

        return {
            success: false,
            message: "Invalid Email or Password"
        };

    }

    // Student Login

    // Student Login

    const student = studentAccounts.find(

        item =>

            item.email === email &&

            item.password === password

    );

    if (student) {

        localStorage.setItem(

            "cpms_user",

            JSON.stringify({

                role: "student",

                name: student.name,

                email: student.email

            })

        );

        return {

            success: true,

            role: "student"

        };

    }

    // 👇 ADD THIS

    return {

        success: false,

        message: "Invalid Email or Password"

    };

};