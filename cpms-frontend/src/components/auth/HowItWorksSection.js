import {
    UserPlus,
    LogIn,
    Users,
    Trophy
} from "lucide-react";

function Step({ icon, number, title, description }) {

    return (

        <div className="relative bg-white rounded-3xl shadow-sm p-8">

            <div className="absolute -top-4 right-6 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

                {number}

            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">

                {icon}

            </div>

            <h3 className="text-2xl font-bold mb-4">

                {title}

            </h3>

            <p className="text-slate-600 leading-7">

                {description}

            </p>

        </div>

    );

}

function HowItWorksSection() {

    return (

        <section
            id="how"
            className="max-w-7xl mx-auto px-8 py-24"
        >

            <div className="text-center mb-16">

                <h2 className="text-5xl font-black">

                    How It Works

                </h2>

                <p className="text-slate-600 mt-5">

                    Four simple steps.

                </p>

            </div>

            <div className="grid lg:grid-cols-4 gap-8">

                <Step

                    number="1"

                    icon={<UserPlus size={32}/>}

                    title="Register"

                    description="University creates its account."

                />

                <Step

                    number="2"

                    icon={<LogIn size={32}/>}

                    title="Login"

                    description="Login using university credentials."

                />

                <Step

                    number="3"

                    icon={<Users size={32}/>}

                    title="Manage"

                    description="Maintain students and placement records."

                />

                <Step

                    number="4"

                    icon={<Trophy size={32}/>}

                    title="Track"

                    description="Monitor placement progress easily."

                />

            </div>

        </section>

    );

}

export default HowItWorksSection;