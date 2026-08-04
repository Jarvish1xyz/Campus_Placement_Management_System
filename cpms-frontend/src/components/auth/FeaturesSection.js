import {
    Users,
    GraduationCap,
    ShieldCheck,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

function FeaturesSection() {

    return (

        <section
            id="features"
            className="max-w-7xl mx-auto px-8 py-24"
        >

            <div className="text-center mb-16">

                <h2 className="text-5xl font-black">

                    Features

                </h2>

                <p className="mt-5 text-slate-600">

                    Everything required for managing placements.

                </p>

            </div>

            <div className="grid lg:grid-cols-3 gap-8">

                <FeatureCard

                    icon={<Users className="w-12 h-12 text-blue-600"/>}

                    title="Student Management"

                    description="Manage complete student records with filtering, searching and profile management."

                />

                <FeatureCard

                    icon={<GraduationCap className="w-12 h-12 text-blue-600"/>}

                    title="University Dashboard"

                    description="Monitor student statistics, eligibility and placement progress from one dashboard."

                />

                <FeatureCard

                    icon={<ShieldCheck className="w-12 h-12 text-blue-600"/>}

                    title="Secure Login"

                    description="Role based authentication for universities and students."

                />

            </div>

        </section>

    );

}

export default FeaturesSection;