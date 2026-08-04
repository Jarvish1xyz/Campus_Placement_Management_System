function StatCard({ number, title }) {
    return (
        <div className="bg-white rounded-3xl shadow-sm p-8 text-center hover:shadow-lg transition">

            <h2 className="text-5xl font-black text-blue-600">
                {number}
            </h2>

            <p className="mt-4 text-slate-600 font-medium">
                {title}
            </p>

        </div>
    );
}

function StatsSection() {

    return (

        <section
            id="stats"
            className="bg-white py-24 mt-10"
        >

            <div className="max-w-7xl mx-auto px-8">

                <div className="text-center mb-16">

                    <h2 className="text-5xl font-black">

                        CPMS in Numbers

                    </h2>

                    <p className="mt-4 text-slate-600">

                        Everything at one place.

                    </p>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    <StatCard
                        number="350+"
                        title="Students"
                    />

                    <StatCard
                        number="20"
                        title="Departments"
                    />

                    <StatCard
                        number="142"
                        title="Placed Students"
                    />

                    <StatCard
                        number="92%"
                        title="Placement Rate"
                    />

                </div>

            </div>

        </section>

    );

}

export default StatsSection;