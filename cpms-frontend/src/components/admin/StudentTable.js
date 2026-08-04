import StudentRow from "./StudentRow";

function StudentTable({ students, onEdit, onDelete }) {

    return (
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <table className="w-full">
                <thead className="bg-slate-100">
                    <tr>
                        <th className="text-left px-5 py-4">Roll No</th>
                        <th className="text-left">Student Name</th>
                        <th className="text-left">Department</th>
                        <th className="text-left">CGPA</th>
                        <th className="text-left">Status</th>
                        <th className="text-center">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.length === 0 ?
                            (
                                <tr>
                                    <td
                                    colSpan="6"
                                        className="text-center py-12 text-slate-500"
                                >
                                    No Students Found.
                                </td>
                            </tr>
                            )
                            :
                            (
                                students.map(student => (
                                    <StudentRow
                                        key={student.id}
                                        student={student}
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

export default StudentTable;