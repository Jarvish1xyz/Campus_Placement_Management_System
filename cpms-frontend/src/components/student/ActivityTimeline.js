function ActivityTimeline({

    activities

}) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-6">

                Recent Activity

            </h2>

            {

                activities.map((activity,index)=>(

                    <div

                        key={index}

                        className="flex items-center gap-4 mb-5"

                    >

                        <div className="w-3 h-3 rounded-full bg-blue-600"/>

                        <span>

                            {activity}

                        </span>

                    </div>

                ))

            }

        </div>

    );

}

export default ActivityTimeline;