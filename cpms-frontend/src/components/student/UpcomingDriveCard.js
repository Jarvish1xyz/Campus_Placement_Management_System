function UpcomingDriveCard({

    drive

}) {

    return (

        <div className="border rounded-2xl p-5 mb-4">

            <div className="flex justify-between">

                <div>

                    <h3 className="font-bold text-lg">

                        {drive.company}

                    </h3>

                    <p className="text-slate-500">

                        {drive.role}

                    </p>

                </div>

                <span className="text-blue-600 font-semibold">

                    {drive.status}

                </span>

            </div>

            <div className="mt-4 text-sm text-slate-500">

                Drive Date : {drive.date}

            </div>

        </div>

    );

}

export default UpcomingDriveCard;