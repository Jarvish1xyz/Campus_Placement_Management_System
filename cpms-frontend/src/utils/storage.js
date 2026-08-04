export const saveStudents = (students) => {

    localStorage.setItem(
        "cpms_students",
        JSON.stringify(students)
    );

};

export const loadStudents = (defaultStudents) => {

    const data = localStorage.getItem("cpms_students");

    if (!data) {

        return defaultStudents;

    }

    return JSON.parse(data);

};