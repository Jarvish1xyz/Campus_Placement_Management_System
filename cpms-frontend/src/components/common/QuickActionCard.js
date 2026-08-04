function QuickActionCard({
    title,
    icon: Icon,
}) {

    return (

        <button
            onClick={() => alert("Coming Soon 🚀")}
            className="
                bg-white
                rounded-2xl
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                p-5
                flex
                flex-col
                items-center
                justify-center
                gap-4
                w-full
            "
        >

            <Icon
                size={32}
                className="text-blue-600"
            />

            <span
                className="
                    text-sm
                    font-semibold
                "
            >
                {title}
            </span>

        </button>

    );
}

export default QuickActionCard;