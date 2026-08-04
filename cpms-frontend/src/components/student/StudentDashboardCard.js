function StudentDashboardCard({

    title,

    value

}){

    return(

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <p className="text-slate-500">

                {title}

            </p>

            <h1 className="text-3xl font-bold mt-3">

                {value}

            </h1>

        </div>

    );

}

export default StudentDashboardCard;