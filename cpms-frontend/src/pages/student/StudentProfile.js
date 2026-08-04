import { Mail, Phone, GraduationCap, Hash, User, BookOpen, Award, Calendar } from "lucide-react";
import { LetterAvatar } from "../../components/common";

function StudentProfile() {

    const user = JSON.parse(localStorage.getItem("cpms_user"));

    return (

        <div className="space-y-6">

            <div className="bg-white rounded-3xl shadow-sm p-8">

                <div className="flex items-center gap-8">

                    <LetterAvatar
                        name={user?.universityName || "University"}
                        size={120}
                        textSize="text-4xl"
                    />
                    <div className="flex-1">

                        <h1 className="text-4xl font-bold">

                            {user?.name}

                        </h1>

                        <p className="text-slate-500 mt-2">

                            Computer Science Student

                        </p>

                        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl">

                            Edit Profile

                        </button>

                    </div>

                </div>

            </div>

            <div className="grid lg:grid-cols-2 gap-6">

                <div className="bg-white rounded-3xl p-8">

                    <h2 className="text-xl font-bold mb-6">

                        Personal Information

                    </h2>

                    <div className="space-y-5">

                        <ProfileRow icon={<User size={18} />} title="Name" value={user?.name} />
                        <ProfileRow icon={<Mail size={18} />} title="Email" value={user?.email} />
                        <ProfileRow icon={<Phone size={18} />} title="Phone" value="+91 9876543210" />
                        <ProfileRow icon={<Hash size={18} />} title="Roll Number" value="CSE001" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl p-8">

                    <h2 className="text-xl font-bold mb-6">

                        Academic Information

                    </h2>

                    <div className="space-y-5">

                        <ProfileRow icon={<GraduationCap size={18} />} title="Department" value="Computer Science" />
                        <ProfileRow icon={<BookOpen size={18} />} title="Semester" value="5" />
                        <ProfileRow icon={<Award size={18} />} title="CGPA" value="8.36" />
                        <ProfileRow icon={<Calendar size={18} />} title="Placement Status" value="Eligible" />

                    </div>

                </div>

            </div>

        </div>

    )

}

function ProfileRow({ icon, title, value }) {

    return (

        <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">

                {icon}

            </div>

            <div>

                <p className="text-sm text-slate-500">

                    {title}

                </p>

                <h3 className="font-semibold">

                    {value}

                </h3>

            </div>

        </div>

    )

}

export default StudentProfile;