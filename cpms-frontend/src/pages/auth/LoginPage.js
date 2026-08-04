import LoginForm from "../../components/auth/LoginForm";

function LoginPage() {

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center px-6">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-black">
                        Welcome Back
                    </h1>

                    <p className="text-slate-500 mt-3">
                        Login to continue
                    </p>

                </div>

                <LoginForm />

            </div>

        </div>

    );

}

export default LoginPage;