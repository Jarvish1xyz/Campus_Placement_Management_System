import CompanyRow from "./CompanyRow";

function CompanyTable({

    companies,

    onEdit,

    onDelete

}) {

    return (

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-100">

                    <tr>

                        <th className="text-left px-5 py-4">
                            Company
                        </th>

                        <th className="text-left">
                            Industry
                        </th>

                        <th className="text-left">
                            Location
                        </th>

                        <th className="text-left">
                            Package
                        </th>

                        <th className="text-center">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        companies.length === 0 ?

                            (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center py-12 text-slate-500"
                                    >

                                        No Companies Found.

                                    </td>

                                </tr>

                            )

                            :

                            (

                                companies.map(company => (

                                    <CompanyRow

                                        key={company.id}

                                        company={company}

                                        onEdit={onEdit}

                                        onDelete={onDelete}

                                    />

                                ))

                            )

                    }

                </tbody>

            </table>

        </div>

    );

}

export default CompanyTable;