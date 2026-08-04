function Table({
    columns = [],
    data = [],
    renderRow,
    emptyMessage = "No data found.",
}) {

    return (

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            {columns.map((column) => (

                                <th
                                    key={column}
                                    className="
                                        px-6
                                        py-4
                                        text-left
                                        text-sm
                                        font-semibold
                                        text-slate-700
                                    "
                                >
                                    {column}
                                </th>

                            ))}

                        </tr>

                    </thead>

                    <tbody>

                        {

                            data.length > 0

                                ? data.map(renderRow)

                                : (

                                    <tr>

                                        <td
                                            colSpan={columns.length}
                                            className="
                                                py-10
                                                text-center
                                                text-slate-400
                                            "
                                        >
                                            {emptyMessage}
                                        </td>

                                    </tr>

                                )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Table;