import React, { useEffect, useState, useCallback } from "react";
import Student from "../../components/admin/Student";
import API from "../../api";
import { useNotice } from "../../NoticeContext";
import { address } from "motion/react-client";

const StudentManagement = () => {
    const universityId = JSON.parse(localStorage.getItem("user") || "null")?.universityId;

    const [students, setStudents] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [course, setCourse] = useState([]);

    const { triggerNotice } = useNotice();


    const fetchStudents = useCallback( async () => {
        try {
            const res = await API.get("/api/Student");
            setStudents(res.data.data);
            const dept = await API.get("/api/Department");
            setDepartments(dept.data.data);
            const crs = await API.get("/api/Course");
            setCourse(crs.data.data);
        } catch {
            triggerNotice("Failed to fetch students", "error");
        }
    }, [triggerNotice]);

    useEffect(() => {
        fetchStudents();
    },[]);

    const handleAddStudent = async (data) => {
        console.log(data);
        try {
            const stu = {
                name: data.name,
                email: data.email,
                enrollmentId: data.enrollmentId,
                mobileNumber: data.mobileNumber,
                semester: Number(data.semester),
                cgpa: Number(data.cgpa),
                activeBacklog: Number(data.activeBacklog),
                passingYear: Number(data.passingYear),
                password: "123123",
                universityId: universityId,
                departmentId: 1,
                courseId: 1,
                address: "-",
                roleId: 2
            }


            console.log(stu);
            await API.post("/api/Student", {
                ...stu
            });

            triggerNotice("Student added", "success");
            fetchStudents();
        } catch (err) {
            triggerNotice(err.response?.data?.msg || "Error adding student", "error");
        }
    };

    const handleDeleteStudent = async (id) => {
        try {
            console.log(id);
            await API.delete(`/api/Student/${id}`);
            triggerNotice("Student deleted", "success");
            fetchStudents();
        } catch {
            triggerNotice("Error deleting student", "error");
        }
    };

    return (
        <Student
            students={students}
            onDelete={handleDeleteStudent}
            onAdd={handleAddStudent}
            departments={departments}
            course={course}
        />
    );
};

export default StudentManagement;