import { Building2, Mail, Phone, MapPin, ShieldCheck, Calendar, Users, GraduationCap } from "lucide-react";
import { LetterAvatar } from "../../components/common";

function AdminProfile() {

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
                            {user?.universityName || "University Admin"}
                        </h1>

                        <p className="text-slate-500 mt-2">
                            University Administrator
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
                        University Information
                    </h2>

                    <div className="space-y-5">

                        <ProfileRow icon={<Building2 size={18} />} title="University" value={user?.universityName} />
                        <ProfileRow icon={<Mail size={18} />} title="Email" value={user?.email} />
                        <ProfileRow icon={<Phone size={18} />} title="Phone" value="+91 9876543210" />
                        <ProfileRow icon={<MapPin size={18} />} title="Address" value="India" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl p-8">

                    <h2 className="text-xl font-bold mb-6">
                        Account
                    </h2>

                    <div className="space-y-5">

                        <ProfileRow icon={<ShieldCheck size={18} />} title="Role" value="Administrator" />
                        <ProfileRow icon={<Calendar size={18} />} title="Created" value="15 July 2026" />
                        <ProfileRow icon={<Users size={18} />} title="Students" value="1250" />
                        <ProfileRow icon={<GraduationCap size={18} />} title="Departments" value="8" />

                    </div>

                </div>

            </div>

        </div>

    );

}

function ProfileRow({ icon, title, value }) {

    return (

        <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">

                {icon}

            </div>

            <div>

                <p className="text-sm text-slate-500">{title}</p>

                <h3 className="font-semibold">{value}</h3>

            </div>

        </div>

    )

}

export default AdminProfile;