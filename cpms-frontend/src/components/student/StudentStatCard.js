function StudentStatCard({

    title,

    value,

    color

}) {

    const colors = {

        blue: "bg-blue-50 text-blue-600",

        green: "bg-green-50 text-green-600",

        orange: "bg-orange-50 text-orange-600",

        purple: "bg-purple-50 text-purple-600"

    };

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>

                <span className="font-bold">

                    {title[0]}

                </span>

            </div>

            <h2 className="text-3xl font-bold mt-6">

                {value}

            </h2>

            <p className="text-slate-500 mt-2">

                {title}

            </p>

        </div>

    );

}

export default StudentStatCard;