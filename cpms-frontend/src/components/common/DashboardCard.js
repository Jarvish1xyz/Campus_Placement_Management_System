function DashboardCard({
    title,
    value,
    subtitle,
    icon: Icon,
    color = "blue",
}) {

    const colors = {
        blue: "bg-blue-100 text-blue-600",
        green: "bg-green-100 text-green-600",
        orange: "bg-orange-100 text-orange-600",
        purple: "bg-purple-100 text-purple-600",
    };

    return (
        <div
            className="
                bg-white
                rounded-2xl
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                p-6
                flex
                justify-between
                items-center
            "
        >

            <div>

                <p className="text-sm text-slate-500">
                    {title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                    {value}
                </h2>

                <p className="text-xs text-slate-400 mt-2">
                    {subtitle}
                </p>

            </div>

            <div
                className={`
                    w-14
                    h-14
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    ${colors[color]}
                `}
            >
                <Icon size={28} />
            </div>

        </div>
    );
}

export default DashboardCard;