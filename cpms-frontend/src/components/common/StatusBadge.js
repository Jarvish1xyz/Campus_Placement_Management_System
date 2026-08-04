function StatusBadge({ status }) {

    const colors = {
        Eligible: "bg-blue-100 text-blue-700",
        Placed: "bg-green-100 text-green-700",
        Pending: "bg-yellow-100 text-yellow-700",
        Rejected: "bg-red-100 text-red-700",

        Active: "bg-emerald-100 text-emerald-700",
        Upcoming: "bg-indigo-100 text-indigo-700",
        Inactive: "bg-slate-200 text-slate-700",
    };

    return (

        <span
            className={`
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                ${colors[status] || "bg-slate-100 text-slate-700"}
            `}
        >

            {status}

        </span>

    );

}

export default StatusBadge;