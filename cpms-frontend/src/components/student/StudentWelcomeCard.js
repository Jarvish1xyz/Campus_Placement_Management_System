function StudentWelcomeCard({profile}){

    return(

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl text-white p-8">

            <h1 className="text-4xl font-bold">

                Welcome,

                {profile.name}

                👋

            </h1>

            <p className="mt-3 opacity-90">

                Roll No : {profile.rollNo}

            </p>

            <p>

                {profile.department}

            </p>

            <p>

                Semester {profile.semester}

            </p>

        </div>

    );

}

export default StudentWelcomeCard;