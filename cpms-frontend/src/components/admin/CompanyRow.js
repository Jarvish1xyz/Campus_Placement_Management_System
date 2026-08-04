import { Eye, Pencil, Trash2 } from "lucide-react";

function CompanyRow({ company, onEdit, onDelete }) {

    return (

        <tr className="hover:bg-slate-50 transition">

            <td className="px-5 py-4 font-semibold">
                {company.companyName}
            </td>

            <td>{company.industry}</td>

            <td>{company.location}</td>

            <td className="font-semibold text-green-600">
                {company.package}
            </td>

            <td className="text-center">

                <div className="flex justify-center gap-2">

                    <button
                        className="p-2 rounded-lg hover:bg-slate-100"
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() => onEdit(company)}
                        className="p-2 rounded-lg hover:bg-blue-50 text-blue-600"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        onClick={() => {

                            if (window.confirm("Delete this company?")) {

                                onDelete(company.id);

                            }

                        }}
                        className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </tr>

    );

}

export default CompanyRow;