function Timeline({
    activities = [],
}) {

    return (

        <div
            className="
                bg-white
                rounded-2xl
                shadow-sm
                p-6
            "
        >

            <h2
                className="
                    text-lg
                    font-semibold
                    mb-5
                "
            >
                Recent Activities
            </h2>

            <div className="space-y-5">

                {activities.map((activity, index) => (

                    <div
                        key={index}
                        className="
                            flex
                            items-start
                            gap-4
                        "
                    >

                        <div
                            className="
                                w-3
                                h-3
                                mt-2
                                rounded-full
                                bg-blue-600
                            "
                        />

                        <p
                            className="
                                text-sm
                                text-slate-600
                            "
                        >
                            {activity}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Timeline;