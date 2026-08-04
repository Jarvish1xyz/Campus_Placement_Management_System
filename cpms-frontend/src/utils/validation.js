export const validateLogin = (data) => {

    const errors = {};

    if (!data.email.trim()) {
        errors.email = "Email is required";
    }
    else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
        errors.email = "Invalid email address";
    }

    if (!data.password.trim()) {
        errors.password = "Password is required";
    }
    else if (data.password.length < 6) {
        errors.password = "Minimum 6 characters required";
    }

    return errors;

};