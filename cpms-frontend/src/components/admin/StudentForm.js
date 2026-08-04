import FormField from "../auth/FormField";

function StudentForm({

    formData,

    handleChange

}) {

    return (

        <div className="grid grid-cols-2 gap-5">

            <FormField
                label="Student Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Name"
            />

            <FormField
                label="Roll Number"
                name="rollNo"
                value={formData.rollNo}
                onChange={handleChange}
                placeholder="CSE001"
            />

            <FormField
                label="Registration No"
                name="registrationNo"
                value={formData.registrationNo}
                onChange={handleChange}
                placeholder="University Registration"
            />

            <FormField
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@email.com"
            />

            <FormField
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
            />

            <div>

                <label className="block mb-2 font-medium">

                    Department

                </label>

                <select

                    name="department"

                    value={formData.department}

                    onChange={handleChange}

                    className="w-full border rounded-xl px-4 py-3"

                >

                    <option value="">Select</option>

                    <option>Computer Science</option>

                    <option>Information Technology</option>

                    <option>Mechanical</option>

                    <option>Civil</option>

                </select>

            </div>

            <div>

                <label className="block mb-2 font-medium">

                    Semester

                </label>

                <select

                    name="semester"

                    value={formData.semester}

                    onChange={handleChange}

                    className="w-full border rounded-xl px-4 py-3"

                >

                    {[1,2,3,4,5,6,7,8].map((item)=>

                        <option
                            key={item}
                            value={item}
                        >
                            Semester {item}
                        </option>

                    )}

                </select>

            </div>

            <FormField

                label="CGPA"

                name="cgpa"

                value={formData.cgpa}

                onChange={handleChange}

                placeholder="8.50"

            />

            <div>

                <label className="block mb-2 font-medium">

                    Gender

                </label>

                <select

                    name="gender"

                    value={formData.gender}

                    onChange={handleChange}

                    className="w-full border rounded-xl px-4 py-3"

                >

                    <option>Male</option>

                    <option>Female</option>

                </select>

            </div>

            <div>

                <label className="block mb-2 font-medium">

                    Placement Status

                </label>

                <select

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    className="w-full border rounded-xl px-4 py-3"

                >

                    <option>Eligible</option>

                    <option>Placed</option>

                    <option>Not Eligible</option>

                </select>

            </div>

        </div>

    );

}

export default StudentForm;