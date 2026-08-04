import { Pencil, Trash2, Eye } from "lucide-react";

function StudentRow({ student, onEdit, onDelete }) {

    return (

        <tr className="hover:bg-slate-50">
            <td className="px-5 py-4">{student.rollNo}</td>
            <td>{student.name}</td>
            <td>{student.department}</td>
            <td>{student.cgpa}</td>
            <td>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                ${student.status === "Placed"
                        ? "bg-green-100 text-green-700"
                        : student.status === "Eligible"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"}
                `}>
                    {student.status}
                </span>
            </td>
            <td>
                <div className="flex gap-2">
                    <button
                        className="p-2 rounded-lg hover:bg-slate-100"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        onClick={() => onEdit?.(student)}
                        className="p-2 rounded-lg hover:bg-blue-50 text-blue-600"
                    >
                        <Pencil size={18} />
                    </button>
                    <button
                        onClick={() => {
                            if (window.confirm("Delete this student ?")) {
                                onDelete(student.id);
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

export default StudentRow;