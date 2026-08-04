import { useState } from "react";
import { Plus, Search } from "lucide-react";

import studentsData from "../../data/students";
import { loadStudents, saveStudents } from "../../utils/storage";
import StudentTable from "../../components/admin/StudentTable";
import StudentFormModal from "../../components/admin/StudentFormModal";

import {
  PageHeader
} from "../../components/common";

function StudentManagement() {

  const [students, setStudents] = useState(() =>
    loadStudents(studentsData)
  );

  const [editingStudent, setEditingStudent] = useState(null);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const filteredStudents = students.filter(student => {

    return (

      student.name.toLowerCase().includes(search.toLowerCase()) ||

      student.rollNo.toLowerCase().includes(search.toLowerCase()) ||

      student.department.toLowerCase().includes(search.toLowerCase())

    );

  });

  const saveStudent = (student) => {

    let updatedStudents;

    if (editingStudent) {

      updatedStudents = students.map((item) =>

        item.id === student.id
          ? student
          : item

      );

    } else {

      updatedStudents = [

        ...students,

        student

      ];

    }

    setStudents(updatedStudents);

    saveStudents(updatedStudents);

    setEditingStudent(null);

    setShowModal(false);

  };

  const deleteStudent = (id) => {

    const updated = students.filter(

      student => student.id !== id

    );

    setStudents(updated);

    saveStudents(updated);

  };

  return (

    <>

      <PageHeader

        title="Student Management"

        subtitle="Manage all university students."

      />

      <div className="bg-white rounded-3xl shadow-sm p-6 mb-8">

        <div className="flex justify-between items-center">

          <div className="relative w-80">

            <Search

              size={18}

              className="absolute top-3.5 left-4 text-slate-400"

            />

            <input

              type="text"

              placeholder="Search Student..."

              value={search}

              onChange={(e) => setSearch(e.target.value)}

              className="w-full border rounded-xl py-3 pl-11 pr-4"

            />

          </div>

          <button

            onClick={() => setShowModal(true)}

            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"

          >

            <Plus size={18} />

            Add Student

          </button>

        </div>

      </div>

      <StudentTable

        students={filteredStudents}

        onDelete={deleteStudent}

        onEdit={(student) => {

          setEditingStudent(student);

          setShowModal(true);

        }}

      />

      <StudentFormModal

        open={showModal}

        editingStudent={editingStudent}

        onClose={() => {

          setShowModal(false);

          setEditingStudent(null);

        }}

        onSave={saveStudent}

      />

    </>

  );

}

export default StudentManagement;